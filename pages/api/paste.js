import db from "../../lib/db";

export default function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { content } = req.body;

  if (!content) {
    return res.status(400).json({ error: "Content is required" });
  }

  const result = db
    .prepare("INSERT INTO pastes (content) VALUES (?)")
    .run(content);

  res.status(201).json({
    id: result.lastInsertRowid,
    message: "Paste created successfully",
  });
}