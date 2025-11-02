const { Todo } = require("../models");
const { Op } = require("sequelize");

class TodoService {
  constructor() {
    if (TodoService.instance) {
      return TodoService.instance;
    }
    TodoService.instance = this;
  }

  async createTodo(todoData) {
    return await Todo.create(todoData);
  }

  async getAllTodos(filters = {}) {
    const { status = "pending", priority, search, sortBy = "created_at", order = "DESC", page = 1, limit = 50 } = filters;
    
    const whereClause = {};

    if (status) {
      whereClause.status = status;
    }

    if (priority) {
      whereClause.priority = priority;
    }

    if (search) {
      whereClause[Op.or] = [
        { title: { [Op.iLike]: `%${search}%` } },
        { description: { [Op.iLike]: `%${search}%` } },
      ];
    }

    const offset = (page - 1) * limit;

    const { count, rows } = await Todo.findAndCountAll({
      where: whereClause,
      order: [[sortBy, order]],
      limit: parseInt(limit),
      offset: parseInt(offset),
    });

    return {
      todos: rows,
      pagination: {
        total: count,
        page: parseInt(page),
        limit: parseInt(limit),
        totalPages: Math.ceil(count / limit),
      },
    };
  }

  async getTodoById(todoId) {
    return await Todo.findByPk(todoId);
  }

  async updateTodo(todoId, updateData) {
    const todo = await this.getTodoById(todoId);
    if (!todo) {
      return null;
    }
    return await todo.update(updateData);
  }

  async deleteTodo(todoId) {
    const todo = await this.getTodoById(todoId);
    if (!todo) {
      return null;
    }
    await todo.destroy();
    return true;
  }

  async getTodoStats() {
    const totalCount = await Todo.count();
    const pendingCount = await Todo.count({ where: { status: "pending" } });
    const inProgressCount = await Todo.count({ where: { status: "in_progress" } });
    const completedCount = await Todo.count({ where: { status: "completed" } });

    const highPriorityCount = await Todo.count({ 
      where: { 
        priority: "high",
        status: { [Op.ne]: "completed" }
      } 
    });

    const overdueTodos = await Todo.count({
      where: {
        due_date: { [Op.lt]: new Date() },
        status: { [Op.ne]: "completed" }
      }
    });

    return {
      total: totalCount,
      pending: pendingCount,
      in_progress: inProgressCount,
      completed: completedCount,
      high_priority: highPriorityCount,
      overdue: overdueTodos,
    };
  }
}

module.exports = new TodoService();

