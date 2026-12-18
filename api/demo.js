import { put } from "@vercel/blob";

function sanitiseLine(value, maxLen = 1000) {
  return String(value ?? "")
    .replace(/[\r\n]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLen);
}

export default async function handler(req, res) {
  if (req.method === "OPTIONS") {
    res.setHeader("Allow", "POST, OPTIONS");
    return res.status(204).end();
  }

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST, OPTIONS");
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const body = typeof req.body === "string" ? JSON.parse(req.body) : (req.body || {});
    const email = sanitiseLine(body.email, 254);
    const phone = sanitiseLine(body.phone, 60) || "Not provided";
    const interests = sanitiseLine(body.interests, 2000);
    const source = sanitiseLine(body.source, 80) || "Book a demo";

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ error: "Please enter a valid email address." });
    }

    if (!interests || interests.length < 2) {
      return res.status(400).json({ error: "Please tell us briefly what interests you." });
    }

    const now = new Date();
    const pad = (n) => String(n).padStart(2, "0");
    const stamp = `${now.getUTCFullYear()}-${pad(now.getUTCMonth() + 1)}-${pad(now.getUTCDate())} ${pad(now.getUTCHours())}:${pad(now.getUTCMinutes())}:${pad(now.getUTCSeconds())} UTC`;
    const fileStamp = now.toISOString().replace(/[:.]/g, "-");
    const rand = Math.random().toString(36).slice(2, 8);
    const line = `[${stamp}] (${source}) Email: ${email} | Phone: ${phone} | Interests: ${interests}\n`;

    await put(`submissions/${fileStamp}-${rand}.txt`, line, {
      access: "public",
      addRandomSuffix: false,
      contentType: "text/plain; charset=utf-8",
      cacheControlMaxAge: 0
    });

    return res.status(200).json({
      ok: true,
      message: "Thank you. We've received your request and will be in touch within two working days."
    });
  } catch (err) {
    console.error("Demo submission error:", err);
    return res.status(500).json({
      error: "We could not save your request right now. Please try again in a moment."
    });
  }
}
