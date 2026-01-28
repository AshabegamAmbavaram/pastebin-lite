import db from "../../../lib/db";

export default function handler(req, res) {
  const  {id}  = req.query;

  const paste = db
    .prepare("SELECT * FROM pastes WHERE id = ?")
    .get(id);

  if (!paste) {
    return res.status(404).json({ error: "Paste not found" });
  }

  res.status(200).json(paste);
}