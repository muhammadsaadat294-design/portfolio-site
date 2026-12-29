import { createTransport } from "nodemailer";
import { email } from "@/data/portfolio";

export const runtime = "nodejs";

// Per-process throttling for a small portfolio. The destination stays server-side.
const attempts = new Map<string, { count: number; expires: number }>();

function limited(request: Request) {
  const now = Date.now();
  const key = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local";
  for (const [ip, entry] of attempts) {
    if (entry.expires <= now) attempts.delete(ip);
  }
  if (attempts.size >= 1000) return true;
  const entry = attempts.get(key) ?? { count: 0, expires: now + 600_000 };
  attempts.set(key, entry);
  return ++entry.count > 5;
}

function error(status: number) {
  return Response.json({ sent: false }, { status });
}

export async function POST(request: Request) {
  if (request.headers.get("sec-fetch-site") === "cross-site") return error(403);
  if (request.headers.get("content-type")?.split(";")[0] !== "application/json") return error(415);
  const length = Number(request.headers.get("content-length"));
  if (!length || length > 24_000) return error(413);

  const data = await request.json().catch(() => null);
  if (!data || data.website) return error(400);
  const field = (key: string) => typeof data[key] === "string" ? data[key].trim() as string : "";
  const name = field("name");
  const reply = field("email");
  const message = field("message");
  if (!name || name.length > 80 || /[\r\n]/.test(name) ||
      !message || message.length > 3000 || reply.length > 254 ||
      !/^[^\s@<>;,"]+@[^\s@<>;,"]+\.[^\s@<>;,"]+$/.test(reply)) {
    return error(400);
  }

  const pass = process.env.GMAIL_APP_PASSWORD?.replace(/\s/g, "");
  if (!pass) return error(503);
  if (limited(request)) return error(429);

  const mail = createTransport({
    service: "gmail",
    auth: { user: email, pass },
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 15000,
    disableFileAccess: true,
    disableUrlAccess: true,
  });

  try {
    const receipt = await mail.sendMail({
      from: { name: "Portfolio contact", address: email },
      to: email,
      replyTo: { name, address: reply },
      subject: `Portfolio inquiry from ${name}`,
      text: `Name: ${name}\nEmail: ${reply}\n\n${message}`,
    });
    if (!receipt.accepted.includes(email)) return error(502);
    return Response.json({ sent: true });
  } catch (cause) {
    // Keep the visitor's message and SMTP credentials out of deployment logs.
    const code = cause instanceof Error && "code" in cause ? cause.code : "UNKNOWN";
    console.error("Contact email failed", code);
    return error(502);
  }
}
