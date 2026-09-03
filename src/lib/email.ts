/**
 * Transactional email abstraction.
 *
 * By default this just logs to the server console so the app works out of
 * the box with zero email credentials. Swap the body of `sendEmail` for a
 * real provider (Resend, Postmark, SES, Nodemailer + SMTP, etc.) when you're
 * ready to actually receive contact-form emails. Nothing in the client
 * bundle ever sees credentials — this file only ever runs on the server.
 */

interface SendEmailInput {
  to: string;
  subject: string;
  text: string;
}

export async function sendEmail({ to, subject, text }: SendEmailInput) {
  const provider = process.env.EMAIL_PROVIDER;

  if (!provider || provider === "console") {
    console.log("--- [email:console] ---");
    console.log("To:", to);
    console.log("Subject:", subject);
    console.log(text);
    console.log("------------------------");
    return { ok: true };
  }

  if (provider === "resend") {
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) throw new Error("RESEND_API_KEY is not set");

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.EMAIL_FROM ?? "portfolio@resend.dev",
        to,
        subject,
        text,
      }),
    });

    if (!res.ok) throw new Error(`Resend error: ${res.status}`);
    return { ok: true };
  }

  throw new Error(`Unknown EMAIL_PROVIDER: ${provider}`);
}
