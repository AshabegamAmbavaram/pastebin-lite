const createPaste = async () => {
  const res = await fetch("/api/pastes", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ content: text })
  });

  const data = await res.json();
  window.location.href = data.url;
};