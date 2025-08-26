const express = require("express");
const router = express.Router();
const {
  createToDo,
  getAllToDos,
  getToDoById,
  updateToDoById,
  deleteToDoById,
} = require("../controllers/todo.controller");
const { auth } = require("../middleware/auth"); 
router.use(auth);
router.post("/", createToDo);
router.get("/", getAllToDos);
router.get("/:id", getToDoById);
router.patch("/:id", updateToDoById);
router.delete("/:id", deleteToDoById);

module.exports = router;