import { Note } from "./Note";

export function NoteList({ notes, onDeleteNote }) {
  return (
    <ul>
      {notes.map((note) => (
        <Note key={note.id} note={note} onDeleteNote={onDeleteNote} />
      ))}
    </ul>
  );
}
