const { Op } = require('sequelize');
const sequelize = require('../config/sequelize');
const Todo = require('../models/Todo');

// GET /api/todos
const getTodos = async (req, res) => {
  try {
    const {
      completed,
      priority,
      category,
      search,
      sort_by = 'position',
      sort_dir = 'ASC',
      due_from,
      due_to,
      tags,
    } = req.query;

    const where = {};

    if (completed !== undefined) where.completed = completed === 'true';
    if (priority) where.priority = priority;
    if (category) where.category = category;
    if (tags) where.tags = { [Op.overlap]: tags.split(',') };

    if (search) {
      where[Op.or] = [
        { title: { [Op.iLike]: `%${search}%` } },
        { description: { [Op.iLike]: `%${search}%` } },
      ];
    }

    if (due_from || due_to) {
      where.due_date = {};
      if (due_from) where.due_date[Op.gte] = new Date(due_from);
      if (due_to) where.due_date[Op.lte] = new Date(due_to);
    }

    const validSortCols = ['position', 'created_at', 'updated_at', 'due_date', 'priority', 'title'];
    const sortCol = validSortCols.includes(sort_by) ? sort_by : 'position';
    const sortDir = sort_dir.toUpperCase() === 'DESC' ? 'DESC' : 'ASC';

    const todos = await Todo.findAll({
      where,
      order: [[sortCol, sortDir]],
    });

    // Stats
    const stats = {
      total: todos.length,
      completed: todos.filter(t => t.completed).length,
      pending: todos.filter(t => !t.completed).length,
      overdue: todos.filter(t => !t.completed && t.due_date && new Date(t.due_date) < new Date()).length,
    };

    res.json({ success: true, data: todos, stats });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Failed to fetch todos', error: err.message });
  }
};

// GET /api/todos/:id
const getTodoById = async (req, res) => {
  try {
    const todo = await Todo.findByPk(req.params.id);
    if (!todo) return res.status(404).json({ success: false, message: 'Todo not found' });
    res.json({ success: true, data: todo });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// POST /api/todos
const createTodo = async (req, res) => {
  try {
    const maxPositionResult = await Todo.max('position') || 0;
    const todo = await Todo.create({
      ...req.body,
      position: (maxPositionResult || 0) + 1,
    });
    res.status(201).json({ success: true, data: todo });
  } catch (err) {
    console.error(err);
    res.status(400).json({ success: false, message: err.message });
  }
};

// PUT /api/todos/:id
const updateTodo = async (req, res) => {
  try {
    const todo = await Todo.findByPk(req.params.id);
    if (!todo) return res.status(404).json({ success: false, message: 'Todo not found' });
    await todo.update(req.body);
    res.json({ success: true, data: todo });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

// DELETE /api/todos/:id
const deleteTodo = async (req, res) => {
  try {
    const todo = await Todo.findByPk(req.params.id);
    if (!todo) return res.status(404).json({ success: false, message: 'Todo not found' });
    await todo.destroy();
    res.json({ success: true, message: 'Todo deleted' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// PATCH /api/todos/:id/toggle
const toggleTodo = async (req, res) => {
  try {
    const todo = await Todo.findByPk(req.params.id);
    if (!todo) return res.status(404).json({ success: false, message: 'Todo not found' });
    await todo.update({ completed: !todo.completed });
    res.json({ success: true, data: todo });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// POST /api/todos/reorder — drag-and-drop position update
const reorderTodos = async (req, res) => {
  const t = await sequelize.transaction();
  try {
    const { orderedIds } = req.body; // array of todo IDs in new order
    if (!Array.isArray(orderedIds)) {
      return res.status(400).json({ success: false, message: 'orderedIds must be an array' });
    }

    await Promise.all(
      orderedIds.map((id, index) =>
        Todo.update({ position: index }, { where: { id }, transaction: t })
      )
    );

    await t.commit();
    res.json({ success: true, message: 'Todos reordered' });
  } catch (err) {
    await t.rollback();
    res.status(500).json({ success: false, message: err.message });
  }
};

// DELETE /api/todos/bulk — delete completed
const bulkDelete = async (req, res) => {
  try {
    const { ids } = req.body;
    const where = ids?.length ? { id: ids } : { completed: true };
    const count = await Todo.destroy({ where });
    res.json({ success: true, message: `${count} todos deleted` });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/todos/stats
const getStats = async (req, res) => {
  try {
    const now = new Date();
    const weekStart = new Date(now); weekStart.setDate(now.getDate() - now.getDay());
    const weekEnd = new Date(weekStart); weekEnd.setDate(weekStart.getDate() + 7);

    const [total, completed, overdue, dueThisWeek, byPriority, byCategory] = await Promise.all([
      Todo.count(),
      Todo.count({ where: { completed: true } }),
      Todo.count({ where: { completed: false, due_date: { [Op.lt]: now } } }),
      Todo.count({ where: { completed: false, due_date: { [Op.between]: [weekStart, weekEnd] } } }),
      Todo.findAll({
        attributes: ['priority', [sequelize.fn('COUNT', sequelize.col('id')), 'count']],
        group: ['priority'],
        raw: true,
      }),
      Todo.findAll({
        attributes: ['category', [sequelize.fn('COUNT', sequelize.col('id')), 'count']],
        group: ['category'],
        raw: true,
      }),
    ]);

    res.json({
      success: true,
      data: {
        total, completed, pending: total - completed,
        overdue, dueThisWeek, completionRate: total ? Math.round((completed / total) * 100) : 0,
        byPriority, byCategory,
      },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = {
  getTodos, getTodoById, createTodo, updateTodo,
  deleteTodo, toggleTodo, reorderTodos, bulkDelete, getStats,
};
