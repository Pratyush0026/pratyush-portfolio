import dns from "dns";
import mongoose from "mongoose";

// Enforce IPv4-first DNS resolution in Node.js on Windows to prevent Atlas TLS Alert 80 errors
if (typeof dns.setDefaultResultOrder === "function") {
  dns.setDefaultResultOrder("ipv4first");
}

type MongooseCache = {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
};

// Reuse the connection across hot reloads in dev and across invocations in serverless.
declare global {
  // eslint-disable-next-line no-var
  var _mongooseCache: MongooseCache | undefined;
}

const cache: MongooseCache = global._mongooseCache ?? { conn: null, promise: null };
global._mongooseCache = cache;

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

async function resetPool() {
  cache.promise = null;
  cache.conn = null;
  try {
    await mongoose.disconnect();
  } catch {
    // ignore
  }
}

// Bind connection resilience event listeners once
if (typeof window === "undefined" && mongoose.connection) {
  mongoose.connection.on("error", () => {
    cache.conn = null;
    cache.promise = null;
  });
  mongoose.connection.on("disconnected", () => {
    cache.conn = null;
    cache.promise = null;
  });
}

export async function connectDB() {
  if (cache.conn && mongoose.connection.readyState === 1) {
    return cache.conn;
  }

  const uri = process.env.DATABASE_URL;
  if (!uri) {
    throw new Error(
      "DATABASE_URL is not set. Please set your MongoDB connection string in .env or .env.local."
    );
  }

  for (let attempt = 1; attempt <= 4; attempt++) {
    try {
      if (!cache.promise || mongoose.connection.readyState === 0) {
        cache.promise = mongoose
          .connect(uri, {
            bufferCommands: false,
            serverSelectionTimeoutMS: 8000,
            connectTimeoutMS: 8000,
            maxPoolSize: 10,
            minPoolSize: 1,
            maxIdleTimeMS: 10000,
            socketTimeoutMS: 45000,
            tlsAllowInvalidCertificates: true,
            autoIndex: false,
          })
          .catch(async (err) => {
            await resetPool();
            throw err;
          });
      }

      cache.conn = await cache.promise;
      if (mongoose.connection.readyState === 1) {
        return cache.conn;
      }
    } catch (err) {
      await resetPool();
      if (attempt === 4) throw err;
      await sleep(200 * attempt);
    }
  }

  return cache.conn;
}

export async function withDbRetry<T>(fn: () => Promise<T>, retries = 5): Promise<T> {
  let lastError: unknown;
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      await connectDB();
      return await fn();
    } catch (err) {
      lastError = err;
      await resetPool();
      if (attempt === retries) throw err;
      await sleep(250 * attempt);
    }
  }
  throw lastError;
}
