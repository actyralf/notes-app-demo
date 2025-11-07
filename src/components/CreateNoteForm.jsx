import { useState } from "react";

export function CreateNoteForm({ onAddNote }) {
  const [text, setText] = useState("");
  function handleSubmit(e) {
    e.preventDefault();
    onAddNote(text);
  }
  return (
    <form onSubmit={handleSubmit}>
      <input
        value={text}
        onChange={(e) => {
          setText(e.target.value);
        }}
        type="text"
      />
      <button>Add Note</button>
    </form>
  );
}
