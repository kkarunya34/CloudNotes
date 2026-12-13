
const express = require("express");
const router = express.Router();

const {
    createNote,
    getNotes,
    getNoteById,
    updateNote,
    deleteNote
} = require("../controllers/noteController");

// Create a new note
router.post("/", createNote);

// Get all notes
router.get("/", getNotes);

// Get a single note
router.get("/:id", getNoteById);

// Update a note
router.put("/:id", updateNote);

// Delete a note
router.delete("/:id", deleteNote);

module.exports = router;
