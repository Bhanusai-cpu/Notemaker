exports.updateNote = async (req, res) => {
  try {
    const updated = await noteService.updateNote(
      req.params.id,
      req.user.id,
      req.body
    );

    res.status(200).json({
      message: "Note updated",
      data: updated,
    });
  } catch (err) {
    res.status(400).json({
      message: err.message,
    });
  }
};
exports.deleteNote = async (req, res) => {
  try {
    const result = await noteService.deleteNote(
      req.params.id,
      req.user.id
    );

    res.status(200).json(result);
  } catch (err) {
    res.status(400).json({
      message: err.message,
    });
  }
};
