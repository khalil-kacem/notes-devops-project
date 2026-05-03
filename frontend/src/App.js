import React, { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [text, setText] = useState("");
  const [notes, setNotes] = useState([]);

  const fetchNotes = async () => {
    const res = await axios.get("http://192.168.49.2:30287/notes");
    setNotes(res.data);
  };

  const addNote = async () => {
    if (text.trim() === "") return;

    await axios.post("http://192.168.49.2:30287/notes", {
      text: text
    });

    setText("");
    fetchNotes();
  };

  const deleteNote = async (id) => {
    await axios.delete(`http://192.168.49.2:30287/notes/${id}`);
    fetchNotes();
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1>📝 Notes App DevOps</h1>

      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Write note..."
      />

      <button onClick={addNote}>Add</button>

      <ul>
        {notes.map(note => (
          <li key={note.id}>
            {note.text}
            <button onClick={() => deleteNote(note.id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
