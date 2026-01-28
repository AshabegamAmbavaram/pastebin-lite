import db from "../../lib/db";

export async function getServerSideProps({ params }) {
  const paste = db
    .prepare("SELECT content FROM pastes WHERE id = ?")
    .get(params.id);

  if (!paste) {
    return { notFound: true };
  }

  return {
    props: { content: paste.content },
  };
}

export default function PasteView({ content }) {
  return (
    <pre style={{ padding: "20px", whiteSpace: "pre-wrap" }}>
      {content}
    </pre>
  );
}