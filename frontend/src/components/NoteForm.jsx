/* eslint-disable react/prop-types */
import { useState } from "react";

function NoteForm({ onAdd }) {
  const [form, setForm] = useState({ title: "", content: "", tags: "" });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const tagsArray = form.tags.split(",").map((tag) => tag.trim());
    onAdd({ ...form, tags: tagsArray });
    setForm({ title: "", content: "", tags: "" });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="title" placeholder="Title" value={form.title} onChange={handleChange} />
      <textarea name="content" placeholder="Content" value={form.content} onChange={handleChange}></textarea>
      <input name="tags" placeholder="Tags (comma separated)" value={form.tags} onChange={handleChange} />
      <button type="submit">Add Note</button>
    </form>
  );
}

export default NoteForm;
