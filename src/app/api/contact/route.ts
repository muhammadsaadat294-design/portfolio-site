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

  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) return error(503);
  if (limited(request)) return error(429);

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.RESEND_FROM?.trim() || "Portfolio contact <onboarding@resend.dev>",
        to: [email],
        reply_to: reply,
        subject: `Portfolio inquiry from ${name}`,
        text: `Name: ${name}\nEmail: ${reply}\n\n${message}`,
      }),
      signal: AbortSignal.timeout(12000),
    });
    const receipt = await response.json().catch(() => null);
    if (!response.ok || !receipt?.id) {
      // Exclude visitor details, provider messages and credentials from logs.
      console.error("Contact provider rejected request", response.status, receipt?.name);
      return error(response.status === 429 ? 429 : 502);
    }
    return Response.json({ sent: true });
  } catch {
    console.error("Contact provider unavailable");
    return error(502);
  }
}
