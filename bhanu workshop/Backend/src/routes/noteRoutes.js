const express = require("express");
const router = express.Router();
const noteController = require("./note.controller");
const authMiddleware = require("../6_middlewares/auth.middleware");

router.post("/", authMiddleware, noteController.createNote);
router.get("/", authMiddleware, noteController.getMyNotes);

module.exports = router;
router.put("/:id", authMiddleware, noteController.updateNote);
router.delete("/:id", authMiddleware, noteController.deleteNote);