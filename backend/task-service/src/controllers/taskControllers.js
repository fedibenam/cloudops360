const Task = require('../models/task');

const createTask = async (req, res) => {
  const { title, description, status, priority } = req.body;
  const userId = req.user.id;

  try {
    if (!title) {
      return res.status(400).json({ error: 'Title is required' });
    }
    const task = await Task.createTask(userId, title, description, status, priority);
    res.status(201).json({ message: 'Task created successfully', task });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

const getTasks = async (req, res) => {
  const userId = req.user.id;

  try {
    const tasks = await Task.getAllTasksByUser(userId);
    res.json({ tasks });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

const getTask = async (req, res) => {
  const { id } = req.params;
  const userId = req.user.id;

  try {
    const task = await Task.getTaskById(id, userId);
    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }
    res.json({ task });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

const updateTask = async (req, res) => {
  const { id } = req.params;
  const userId = req.user.id;

  try {
    const task = await Task.updateTask(id, userId, req.body);
    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }
    res.json({ message: 'Task updated successfully', task });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

const deleteTask = async (req, res) => {
  const { id } = req.params;
  const userId = req.user.id;

  try {
    const result = await Task.deleteTask(id, userId);
    if (!result) {
      return res.status(404).json({ error: 'Task not found' });
    }
    res.json({ message: 'Task deleted successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

module.exports = { 
  createTask, 
  getTasks, 
  getTask,
  updateTask, 
  deleteTask 
};