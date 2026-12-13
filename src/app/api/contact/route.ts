import { NextRequest, NextResponse } from "next/server";
import { contactFormSchema } from "@/lib/validations/contact";
import { checkRateLimit } from "@/lib/rate-limit";
import {
  EmailConfigError,
  sendContactEmail,
} from "@/lib/email/contact-mailer";

export const runtime = "nodejs";

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  const realIp = request.headers.get("x-real-ip");
  if (realIp) return realIp.trim();
  return "unknown";
}

export async function POST(request: NextRequest) {
  try {
    const clientIp = getClientIp(request);
    const rateCheck = checkRateLimit(clientIp);
    if (!rateCheck.allowed) {
      return NextResponse.json(
        {
          error:
            "Too many enquiries submitted recently. Please wait a few minutes before trying again.",
        },
        {
          status: 429,
          headers: rateCheck.retryAfterSeconds
            ? { "Retry-After": String(rateCheck.retryAfterSeconds) }
            : undefined,
        }
      );
    }

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { error: "Invalid request payload. Please try again." },
        { status: 400 }
      );
    }

    const parsed = contactFormSchema.safeParse(body);
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] || "form");
        if (!fieldErrors[key]) {
          fieldErrors[key] = issue.message;
        }
      }
      return NextResponse.json(
        {
          error: "Please check the highlighted fields and try again.",
          fieldErrors,
        },
        { status: 400 }
      );
    }

    if (parsed.data.website && parsed.data.website.length > 0) {
      return NextResponse.json(
        { error: "Submission rejected." },
        { status: 400 }
      );
    }

    await sendContactEmail(parsed.data);

    return NextResponse.json(
      {
        message:
          "Thank you. Your manpower enquiry has been delivered to our team. We will respond shortly.",
      },
      { status: 200 }
    );
  } catch (error) {
    if (error instanceof EmailConfigError) {
      return NextResponse.json(
        {
          error:
            "Email delivery is not configured yet. Please add SMTP credentials to .env.local and restart the server, or contact us directly by phone/email.",
        },
        { status: 503 }
      );
    }

    console.error("Contact form delivery error:", error);
    return NextResponse.json(
      {
        error:
          "We could not deliver your enquiry at the moment. Please contact us directly by phone or email.",
      },
      { status: 500 }
    );
  }
}
