import express from "express";
import Note from "../models/note.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// Create Note
router.post("/", authMiddleware, async (req, res) => {
  try {
    const { title, content, tags } = req.body;
    const newNote = new Note({
      title,
      content,
      tags,
      userId: req.user
    });
    await newNote.save();
    res.status(201).json(newNote);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// Get All Notes (for logged-in user)
router.get("/", authMiddleware, async (req, res) => {
  try {
    const notes = await Note.find({ userId: req.user }).sort({ createdAt: -1 });
    res.json(notes);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// Get Notes by Tag
router.get("/tag/:tag", authMiddleware, async (req, res) => {
  try {
    const notes = await Note.find({
      userId: req.user,
      tags: req.params.tag
    });
    res.json(notes);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// Update Note
router.put("/:id", authMiddleware, async (req, res) => {
  try {
    const { title, content, tags } = req.body;
    const updatedNote = await Note.findOneAndUpdate(
      { _id: req.params.id, userId: req.user },
      { title, content, tags },
      { new: true }
    );
    if (!updatedNote) return res.status(404).json({ msg: "Note not found" });
    res.json(updatedNote);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// Delete Note
router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    const deletedNote = await Note.findOneAndDelete({
      _id: req.params.id,
      userId: req.user
    });
    if (!deletedNote) return res.status(404).json({ msg: "Note not found" });
    res.json({ msg: "Note deleted successfully" });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

export default router;
