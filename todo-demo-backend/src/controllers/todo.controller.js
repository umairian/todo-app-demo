const { ValidationError, NotFoundError } = require("../errors/error-classes");
const {
  createTodoSchema,
  updateTodoSchema,
  getTodosQuerySchema,
} = require("../schemas/todo.schema");
const todoService = require("../services/todo.service");

const createTodo = async (req, res, next) => {
  try {
    const { error, value } = createTodoSchema.validate(req.body);
    if (error) {
      throw new ValidationError(error.message);
    }

    const todo = await todoService.createTodo(value);
    
    res.status(201).json({
      message: "Todo created successfully",
      todo,
    });
  } catch (error) {
    next(error);
  }
};

const getAllTodos = async (req, res, next) => {
  try {
    const { error, value } = getTodosQuerySchema.validate(req.query);
    if (error) {
      throw new ValidationError(error.message);
    }

    const result = await todoService.getAllTodos(value);
    
    res.status(200).json({
      message: "Todos retrieved successfully",
      ...result,
    });
  } catch (error) {
    next(error);
  }
};

const getTodoById = async (req, res, next) => {
  try {
    const { id } = req.params;
    
    const todo = await todoService.getTodoById(id);
    if (!todo) {
      throw new NotFoundError("Todo");
    }

    res.status(200).json({
      message: "Todo retrieved successfully",
      todo,
    });
  } catch (error) {
    next(error);
  }
};

const updateTodo = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { error, value } = updateTodoSchema.validate(req.body);
    
    if (error) {
      throw new ValidationError(error.message);
    }

    const todo = await todoService.updateTodo(id, value);
    if (!todo) {
      throw new NotFoundError("Todo");
    }

    res.status(200).json({
      message: "Todo updated successfully",
      todo,
    });
  } catch (error) {
    next(error);
  }
};

const deleteTodo = async (req, res, next) => {
  try {
    const { id } = req.params;
    
    const result = await todoService.deleteTodo(id);
    if (!result) {
      throw new NotFoundError("Todo");
    }

    res.status(200).json({
      message: "Todo deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

const getTodoStats = async (req, res, next) => {
  try {
    const stats = await todoService.getTodoStats();
    
    res.status(200).json({
      message: "Todo stats retrieved successfully",
      stats,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createTodo,
  getAllTodos,
  getTodoById,
  updateTodo,
  deleteTodo,
  getTodoStats,
};

