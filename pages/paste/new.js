import { useRouter } from "next/router";

export default function NewPaste() {
  const router = useRouter();

  const handleCreate = () => {
    // temporary redirect
    router.push("/");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Create New Paste</h1>

      <textarea
        rows="10"
        cols="60"
        placeholder="Write your paste here..."
      />

      <br /><br />

      <button onClick={handleCreate}>
        Create Paste
      </button>
    </div>
  );
}