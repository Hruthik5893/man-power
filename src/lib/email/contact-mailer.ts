import nodemailer from "nodemailer";
import type { ContactFormValues } from "@/lib/validations/contact";

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function buildEmailHtml(data: ContactFormValues): string {
  const rows: Array<[string, string]> = [
    ["Full Name", data.fullName],
    ["Company Name", data.companyName],
    ["Email Address", data.email],
    ["Phone Number", data.phone],
    ["Service Required", data.serviceRequired],
    ["Workers Required", data.workersRequired],
    ["Work Location", data.workLocation],
    ["Message", data.message],
  ];

  const tableRows = rows
    .map(
      ([label, value]) => `
        <tr>
          <td style="padding:10px 14px;border:1px solid #e2e8f0;background:#f8fafc;font-weight:600;color:#0f172a;width:190px;vertical-align:top;">${escapeHtml(label)}</td>
          <td style="padding:10px 14px;border:1px solid #e2e8f0;color:#334155;white-space:pre-wrap;">${escapeHtml(value)}</td>
        </tr>`
    )
    .join("");

  return `
    <div style="font-family:Arial,Helvetica,sans-serif;max-width:640px;margin:0 auto;color:#0f172a;">
      <div style="background:#0f1218;padding:20px 24px;border-bottom:4px solid #2563eb;">
        <h2 style="margin:0;color:#f8fafc;font-size:20px;">New Manpower Enquiry</h2>
        <p style="margin:4px 0 0;color:#94a3b8;font-size:13px;">Submitted via KBM Manpower Supply Website</p>
      </div>
      <div style="padding:24px;background:#ffffff;border:1px solid #e2e8f0;border-top:none;">
        <table style="width:100%;border-collapse:collapse;font-size:14px;">
          ${tableRows}
        </table>
      </div>
    </div>
  `;
}

export class EmailConfigError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "EmailConfigError";
  }
}

export async function sendContactEmail(data: ContactFormValues): Promise<void> {
  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT || "587");
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASSWORD;
  const receiver = process.env.CONTACT_RECEIVER_EMAIL;
  const sender = process.env.CONTACT_SENDER_EMAIL || user;

  if (!host || !user || !pass || !receiver || !sender) {
    throw new EmailConfigError(
      "Email service is not configured. Missing required SMTP environment variables."
    );
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });

  await transporter.verify();

  await transporter.sendMail({
    from: `"KBM Manpower Supply" <${sender}>`,
    to: receiver,
    replyTo: data.email,
    subject: "New Manpower Enquiry - KBM Website",
    text: [
      "New Manpower Enquiry - KBM Website",
      `Full Name: ${data.fullName}`,
      `Company Name: ${data.companyName}`,
      `Email: ${data.email}`,
      `Phone: ${data.phone}`,
      `Service Required: ${data.serviceRequired}`,
      `Workers Required: ${data.workersRequired}`,
      `Work Location: ${data.workLocation}`,
      `Message: ${data.message}`,
    ].join("\n"),
    html: buildEmailHtml(data),
  });
}
