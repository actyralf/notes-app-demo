export function Note({ note, onDeleteNote }) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        border: "1px solid black",
        padding: 6,
      }}
    >
      <p>{note.text}</p>
      <button
        onClick={() => {
          onDeleteNote(note.id);
        }}
      >
        X
      </button>
    </div>
  );
}
