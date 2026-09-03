/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Admin-entered image/cover URLs can point anywhere, so this stays a
    // wildcard rather than a fixed allowlist. If you later move uploads to
    // a single provider (S3/Cloudinary/etc.), narrow this to that hostname.
    remotePatterns: [{ protocol: "https", hostname: "**" }],
  },
};

export default nextConfig;
