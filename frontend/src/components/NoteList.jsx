/* eslint-disable react/prop-types */
import { useState } from "react";

function NoteList({ notes, onUpdate, onDelete }) {
  const [editId, setEditId] = useState(null);
  const [editForm, setEditForm] = useState({ title: "", content: "", tags: "" });

  const startEdit = (note) => {
    setEditId(note._id);
    setEditForm({
      title: note.title,
      content: note.content,
      tags: note.tags.join(", ")
    });
  };

  const handleChange = (e) => setEditForm({ ...editForm, [e.target.name]: e.target.value });

  const saveEdit = () => {
    const tagsArray = editForm.tags.split(",").map((tag) => tag.trim());
    onUpdate(editId, { ...editForm, tags: tagsArray });
    setEditId(null);
  };

  return (
    <div>
      {notes.map((note) =>
        editId === note._id ? (
          <div key={note._id}>
            <input name="title" value={editForm.title} onChange={handleChange} />
            <textarea name="content" value={editForm.content} onChange={handleChange}></textarea>
            <input name="tags" value={editForm.tags} onChange={handleChange} />
            <button onClick={saveEdit}>Save</button>
            <button onClick={() => setEditId(null)}>Cancel</button>
          </div>
        ) : (
          <div key={note._id}>
            <h3>{note.title}</h3>
            <p>{note.content}</p>
            <p><strong>Tags:</strong> {note.tags.join(", ")}</p>
            <button onClick={() => startEdit(note)}>Edit</button>
            <button onClick={() => onDelete(note._id)}>Delete</button>
          </div>
        )
      )}
    </div>
  );
}

export default NoteList;
