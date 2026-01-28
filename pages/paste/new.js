import { useState } from "react";
import { useRouter } from "next/router";

export default function NewPaste() {
  const [content, setContent] = useState("");
  const router = useRouter();

  const createPaste = async () => {
    const res = await fetch("/api/pastes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        content,
        ttl_seconds: 3600,
        max_views: 5,
      }),
    });

    const data = await res.json();
    router.push(`/p/${data.id}`);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Create New Paste</h1>

      <textarea
        rows="10"
        cols="60"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Write your paste here..."
      />

      <br /><br />

      <button onClick={createPaste}>Create Paste</button>
    </div>
  );
}