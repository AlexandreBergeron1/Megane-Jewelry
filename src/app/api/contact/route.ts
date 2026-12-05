import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

// Replace with your inbox while testing; set to your shop email for production
const SEND_EMAIL = "megane.jewelry@gmail.com";

export async function POST(req: NextRequest) {
  const { name, email, requestType, message, recaptchaToken } = await req.json();

  if (!name || !email || !message || !recaptchaToken) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  }

  // Verify reCAPTCHA
  const verify = await fetch("https://www.google.com/recaptcha/api/siteverify", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      secret: process.env.RECAPTCHA_SECRET_KEY!,
      response: recaptchaToken,
    }),
  });
  const result = await verify.json();
  if (!result.success || result.score < 0.5) {
    return NextResponse.json({ error: "Failed reCAPTCHA" }, { status: 403 });
  }

  // Send the message to the shop
  const { error } = await resend.emails.send({
    from: "onboarding@resend.dev", // test sender; use your verified domain later
    to: SEND_EMAIL,
    replyTo: email,
    subject: `New contact message: ${requestType}`,
    html: `<p><strong>${name}</strong> (${email})</p><p>${message}</p>`,
  });

  if (error) {
    console.error("Resend error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}