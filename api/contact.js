import nodemailer from "nodemailer";

const WINDOW_MS = 15 * 60 * 1000;
const MAX_REQUESTS = 5;
const MAX_PAYLOAD_BYTES = 12000;
const ipRequests = new Map();

function isRateLimited(ip) {
  const now = Date.now();
  const record = ipRequests.get(ip) || { count: 0, start: now };

  if (now - record.start > WINDOW_MS) {
    ipRequests.set(ip, { count: 1, start: now });
    return false;
  }

  record.count += 1;
  ipRequests.set(ip, record);

  if (ipRequests.size > 500) {
    for (const [key, val] of ipRequests.entries()) {
      if (now - val.start > WINDOW_MS) ipRequests.delete(key);
    }
  }

  return record.count > MAX_REQUESTS;
}

function stripCrlf(str) {
  return String(str || "").replace(/[\r\n]+/g, " ");
}

function sanitize(str, allowNewlines = false) {
  let value = String(str || "").replace(/<[^>]*>/g, "").replace(/[<>]/g, "").trim();
  if (!allowNewlines) value = stripCrlf(value);
  return value;
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

function isAllowedOrigin(req) {
  const origin = req.headers.origin;
  if (!origin) return true;

  try {
    const originHost = new URL(origin).host;
    const requestHost = req.headers.host;
    const allowedOrigin = process.env.ALLOWED_ORIGIN
      ? new URL(process.env.ALLOWED_ORIGIN).host
      : null;

    return originHost === requestHost || (allowedOrigin && originHost === allowedOrigin);
  } catch {
    return false;
  }
}

export default async function handler(req, res) {
  res.setHeader("Content-Type", "application/json");
  res.setHeader("Cache-Control", "no-store, max-age=0");
  res.setHeader("X-Content-Type-Options", "nosniff");

  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed." });
  }

  if (!isAllowedOrigin(req)) {
    return res.status(403).json({ message: "Origin not allowed." });
  }

  const contentType = String(req.headers["content-type"] || "").toLowerCase();
  if (!contentType.includes("application/json")) {
    return res.status(415).json({ message: "Content-Type must be application/json." });
  }

  const body = req.body || {};

  if (Buffer.byteLength(JSON.stringify(body), "utf8") > MAX_PAYLOAD_BYTES) {
    return res.status(413).json({ message: "Payload too large." });
  }

  const ip =
    req.headers["x-forwarded-for"]?.split(",")[0]?.trim() ||
    req.socket?.remoteAddress ||
    "unknown";

  if (isRateLimited(ip)) {
    return res.status(429).json({
      message: "Too many requests. Please try again after 15 minutes."
    });
  }

  const honeypot = sanitize(body.website);
  const startedAt = Number(body.startedAt || 0);
  const fillTime = startedAt > 0 ? Date.now() - startedAt : 99999;

  if (honeypot || fillTime < 1500) {
    return res.status(200).json({ message: "Message sent successfully!" });
  }

  const name = sanitize(body.name);
  const email = sanitize(body.email);
  const subject = sanitize(body.subject);
  const message = sanitize(body.message, true);

  if (name.length < 2 || name.length > 80) {
    return res.status(400).json({ message: "Invalid name." });
  }

  if (!isValidEmail(email) || email.length > 120) {
    return res.status(400).json({ message: "Invalid email address." });
  }

  if (subject.length < 3 || subject.length > 120) {
    return res.status(400).json({ message: "Invalid subject." });
  }

  if (message.length < 10 || message.length > 2000) {
    return res.status(400).json({ message: "Invalid message length." });
  }

  const requiredEnv = ["SMTP_USER", "SMTP_PASS", "SMTP_FROM"];
  const missing = requiredEnv.filter((key) => !process.env[key]);

  if (missing.length > 0) {
    console.error("Contact API missing env vars:", missing.join(", "));
    return res.status(500).json({
      message: "Email service is not configured. Please email directly."
    });
  }

  try {
    const pass = String(process.env.SMTP_PASS || "").replace(/\s+/g, "");

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtp.gmail.com",
      port: Number(process.env.SMTP_PORT || 587),
      secure: false,
      requireTLS: true,
      auth: {
        user: process.env.SMTP_USER,
        pass
      },
      connectionTimeout: 8000,
      greetingTimeout: 8000,
      socketTimeout: 10000
    });

    await transporter.sendMail({
      from: `"Portfolio Contact" <${process.env.SMTP_FROM}>`,
      to: process.env.SMTP_TO || process.env.SMTP_USER,
      replyTo: email,
      subject: `[Portfolio] ${subject}`,
      text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    });

    return res.status(200).json({ message: "Message sent successfully!" });
  } catch (error) {
    console.error("Contact API SMTP error:", error?.message || error);
    return res.status(500).json({
      message: "Failed to send message. Please try again or email directly."
    });
  }
}