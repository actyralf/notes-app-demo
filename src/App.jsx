import "./App.css";
import { useState, useEffect } from "react";
import { NoteList } from "./components/NoteList";
import { CreateNoteForm } from "./components/CreateNoteForm";

const API_BASE_URL = "http://localhost:3000";

function App() {
  const [notes, setNotes] = useState([]);
  async function loadNotes() {
    try {
      const response = await fetch(`${API_BASE_URL}/notes`);
      if (!response.ok) {
        throw new Error("error: statuscode" + response.status);
      }
      const data = await response.json();
      console.log(data);
      setNotes(data);
    } catch (err) {
      alert("Something went wrong");
      console.log(err);
    }
  }
  useEffect(() => {
    loadNotes();
  }, []);

  async function handleAddNote(text) {
    try {
      const response = await fetch(`${API_BASE_URL}/notes`, {
        method: "POST",
        body: JSON.stringify({ text }),
        headers: {
          "Content-Type": "application/json",
        },
      });
      if (!response.ok) {
        throw new Error("error: statuscode" + response.status);
      }
      const data = await response.json();
      console.log(data);
      loadNotes();
    } catch (err) {
      alert("Something went wrong");
      console.log(err);
    }
  }

  async function handleDeleteNote(id) {
    try {
      const response = await fetch(`${API_BASE_URL}/notes/${id}`, {
        method: "DELETE",
      });
      if (!response.ok) {
        throw new Error("error: statuscode" + response.status);
      }
      const data = await response.json();
      console.log(data);
      loadNotes();
    } catch (err) {
      alert("Something went wrong");
      console.log(err);
    }
  }

  return (
    <>
      <h1>Notes App</h1>
      <CreateNoteForm onAddNote={handleAddNote} />
      <NoteList notes={notes} onDeleteNote={handleDeleteNote} />
    </>
  );
}

export default App;
