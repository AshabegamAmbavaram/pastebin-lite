import db from "../../../lib/db";

export default function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { content, ttl_seconds, max_views } = req.body;

  if (!content) {
    return res.status(400).json({ error: "Content is required" });
  }

  const id = Math.random().toString(36).substring(2, 8);
  const now = Date.now();

  const expiresAt = ttl_seconds
    ? now + ttl_seconds * 1000
    : null;

  db.prepare(`
    INSERT INTO pastes (id, content, expires_at, remaining_views)
    VALUES (?, ?, ?, ?)
  `).run(
    id,
    content,
    expiresAt,
    max_views ?? null
  );

  return res.status(201).json({
    id,
    url: `${req.headers.origin}/p/${id}`
  });
}