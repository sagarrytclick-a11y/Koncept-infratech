import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

interface ContactPayload {
  name?: string;
  phone?: string;
  email?: string;
  city?: string;
  projectType?: string;
  message?: string;
  source?: string;
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(request: Request) {
  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const name = (body.name ?? "").trim();
  const phone = (body.phone ?? "").trim();
  const email = (body.email ?? "").trim();
  const city = (body.city ?? "Not specified").trim();
  const projectType = (body.projectType ?? "General Inquiry").trim();
  const message = (body.message ?? "").trim();
  const source = (body.source ?? "Website Form").trim();

  if (!name || name.length < 2) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid name." },
      { status: 400 }
    );
  }

  const phoneDigits = phone.replace(/\D/g, "");
  if (phoneDigits.length < 7 || phoneDigits.length > 15) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid phone number." },
      { status: 400 }
    );
  }

  if (email && !isValidEmail(email)) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT ?? "465");
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const to = process.env.CONTACT_TO_EMAIL ?? user;
  const from = process.env.SMTP_FROM ?? user;
  const secure =
    process.env.SMTP_SECURE !== undefined
      ? process.env.SMTP_SECURE === "true"
      : port === 465;

  if (!host || !user || !pass || !to || !from) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Email service is not configured yet. Please add SMTP credentials in .env.local.",
      },
      { status: 503 }
    );
  }

  try {
    const transporter = nodemailer.createTransport({
      host,
      port,
      secure,
      auth: { user, pass },
    });

    const subject = `New Lead (${city}) — ${projectType} | Koncept Infratech`;

    const text = [
      `New inquiry received from Koncept Infratech website`,
      ``,
      `Source: ${source}`,
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Email: ${email || "Not provided"}`,
      `City: ${city}`,
      `Project Type: ${projectType}`,
      `Message: ${message || "None"}`,
    ].join("\n");

    const html = `
      <div style="font-family: Arial, sans-serif; color: #152849; max-width: 600px;">
        <h2 style="margin: 0 0 12px; color: #152849;">New Inquiry — Koncept Infratech</h2>
        <p style="margin: 0 0 18px; color: #5b5550; font-size: 14px;">
          Received via <strong>${escapeHtml(source)}</strong>
        </p>
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr>
            <td style="padding: 8px 12px; border: 1px solid #ede1d5; background: #fff9f4; font-weight: bold; width: 34%;">Name</td>
            <td style="padding: 8px 12px; border: 1px solid #ede1d5;">${escapeHtml(name)}</td>
          </tr>
          <tr>
            <td style="padding: 8px 12px; border: 1px solid #ede1d5; background: #fff9f4; font-weight: bold;">Phone</td>
            <td style="padding: 8px 12px; border: 1px solid #ede1d5;">${escapeHtml(phone)}</td>
          </tr>
          <tr>
            <td style="padding: 8px 12px; border: 1px solid #ede1d5; background: #fff9f4; font-weight: bold;">Email</td>
            <td style="padding: 8px 12px; border: 1px solid #ede1d5;">${escapeHtml(email || "Not provided")}</td>
          </tr>
          <tr>
            <td style="padding: 8px 12px; border: 1px solid #ede1d5; background: #fff9f4; font-weight: bold;">City</td>
            <td style="padding: 8px 12px; border: 1px solid #ede1d5;">${escapeHtml(city)}</td>
          </tr>
          <tr>
            <td style="padding: 8px 12px; border: 1px solid #ede1d5; background: #fff9f4; font-weight: bold;">Project Type</td>
            <td style="padding: 8px 12px; border: 1px solid #ede1d5;">${escapeHtml(projectType)}</td>
          </tr>
          <tr>
            <td style="padding: 8px 12px; border: 1px solid #ede1d5; background: #fff9f4; font-weight: bold;">Message</td>
            <td style="padding: 8px 12px; border: 1px solid #ede1d5; white-space: pre-line;">${escapeHtml(message || "None")}</td>
          </tr>
        </table>
      </div>
    `;

    await transporter.sendMail({
      from,
      to,
      replyTo: email || undefined,
      subject,
      text,
      html,
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Nodemailer send error:", error);
    return NextResponse.json(
      { ok: false, error: "Could not send inquiry right now. Please call or WhatsApp us." },
      { status: 500 }
    );
  }
}
