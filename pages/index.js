export default function Home() {
  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1>Pastebin Lite</h1>
      <p>Application deployed successfully 🎉</p>

      <ul>
        <li>
          <a href="/paste/new">Create New Paste</a>
        </li>
        <li>
          <a href="/api/health">Health Check API</a>
        </li>
      </ul>
    </div>
  );
}