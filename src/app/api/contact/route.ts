import { NextResponse } from "next/server";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Prevent Google Sheets formula injection (=SUM, +cmd, -cmd, @cmd)
function sanitizeCell(value: string, maxLen: number): string {
  const trimmed = value.trim().slice(0, maxLen);
  return /^[=+\-@\t\r]/.test(trimmed) ? `'${trimmed}` : trimmed;
}

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  // Honeypot trap for bots
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return NextResponse.json({ ok: true });
  }

  const name = typeof body.name === "string" ? sanitizeCell(body.name, 100) : "";
  const email = typeof body.email === "string" ? body.email.trim().slice(0, 200) : "";
  const subject = typeof body.subject === "string" ? sanitizeCell(body.subject, 200) : "";
  const message = typeof body.message === "string" ? sanitizeCell(body.message, 3000) : "";

  if (!name || !EMAIL_RE.test(email) || !subject || !message) {
    return NextResponse.json(
      { error: "Please fill in all fields with a valid email address." },
      { status: 400 }
    );
  }

  const webhookUrl = process.env.GOOGLE_SHEET_WEBHOOK_URL;
  if (!webhookUrl) {
    return NextResponse.json(
      { error: "Contact form is not configured yet. Please reach out via Email or Zalo." },
      { status: 503 }
    );
  }

  const timestamp = new Date().toLocaleString("vi-VN", {
    timeZone: "Asia/Ho_Chi_Minh",
  });

  try {
    const res = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      redirect: "follow",
      signal: AbortSignal.timeout(10_000),
      body: JSON.stringify({
        timestamp,
        name,
        email: sanitizeCell(email, 200),
        subject,
        message,
      }),
    });

    if (!res.ok) {
      return NextResponse.json(
        { error: "Could not save your message. Please try again or use Zalo/Email." },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Google Sheet webhook error:", error);
    return NextResponse.json(
      { error: "Connection timed out. Please try again or message via Zalo/Email." },
      { status: 504 }
    );
  }
}
