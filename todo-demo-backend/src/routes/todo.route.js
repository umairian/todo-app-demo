const express = require("express");
const router = express.Router();
const todoController = require("../controllers/todo.controller");

// Get todo statistics
router.get("/stats", todoController.getTodoStats);

// Get all todos with filters
router.get("/", todoController.getAllTodos);

// Get todo by ID
router.get("/:id", todoController.getTodoById);

// Create new todo
router.post("/", todoController.createTodo);

// Update todo
router.put("/:id", todoController.updateTodo);

// Delete todo
router.delete("/:id", todoController.deleteTodo);

module.exports = router;

