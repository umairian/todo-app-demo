const Joi = require("joi");

const createTodoSchema = Joi.object({
  title: Joi.string().min(1).max(255).required().messages({
    "string.empty": "Title is required",
    "string.max": "Title must not exceed 255 characters",
    "any.required": "Title is required",
  }),
  description: Joi.string().allow("", null).optional(),
  status: Joi.string()
    .valid("pending", "in_progress", "completed")
    .default("pending")
    .optional(),
  priority: Joi.string()
    .valid("low", "medium", "high")
    .default("medium")
    .optional(),
  due_date: Joi.date().iso().allow(null).optional().messages({
    "date.format": "Due date must be a valid ISO date",
  }),
});

const updateTodoSchema = Joi.object({
  title: Joi.string().min(1).max(255).optional().messages({
    "string.empty": "Title cannot be empty",
    "string.max": "Title must not exceed 255 characters",
  }),
  description: Joi.string().allow("", null).optional(),
  status: Joi.string()
    .valid("pending", "in_progress", "completed")
    .optional(),
  priority: Joi.string()
    .valid("low", "medium", "high")
    .optional(),
  due_date: Joi.date().iso().allow(null).optional().messages({
    "date.format": "Due date must be a valid ISO date",
  }),
}).min(1).messages({
  "object.min": "At least one field must be provided for update",
});

const getTodosQuerySchema = Joi.object({
  status: Joi.string().valid("pending", "in_progress", "completed").allow("", null).optional(),
  priority: Joi.string().valid("low", "medium", "high").allow("", null).optional(),
  search: Joi.string().allow("", null).optional(),
  sortBy: Joi.string()
    .valid("created_at", "updated_at", "due_date", "priority", "title")
    .default("created_at")
    .optional(),
  order: Joi.string()
    .valid("ASC", "DESC")
    .default("DESC")
    .optional(),
  page: Joi.number().integer().min(1).default(1).optional(),
  limit: Joi.number().integer().min(1).max(100).default(50).optional(),
});

module.exports = {
  createTodoSchema,
  updateTodoSchema,
  getTodosQuerySchema,
};

