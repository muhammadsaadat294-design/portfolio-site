import { email } from "@/data/portfolio";

export const runtime = "nodejs";

// FormSubmit activates each site separately. Keep its identity and recipient fixed.
const portfolioUrl = "https://muhammadsaadat.vercel.app/";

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

  if (limited(request)) return error(429);

  try {
    const response = await fetch(`https://formsubmit.co/ajax/${email}`, {
      method: "POST",
      redirect: "error",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        Origin: new URL(portfolioUrl).origin,
        Referer: portfolioUrl,
      },
      body: JSON.stringify({
        name,
        email: reply,
        message,
        _url: portfolioUrl,
        _subject: `Portfolio inquiry from ${name}`,
      }),
      signal: AbortSignal.timeout(20000),
    });
    const receipt = await response.json().catch(() => null);
    // Activation requests and rejected submissions can also return HTTP 200.
    if (!response.ok || (receipt?.success !== true && receipt?.success !== "true")) {
      console.error("Contact provider rejected request", response.status);
      return error(response.status === 429 ? 429 : 502);
    }
    return Response.json({ sent: true });
  } catch {
    console.error("Contact provider unavailable");
    return error(502);
  }
}
