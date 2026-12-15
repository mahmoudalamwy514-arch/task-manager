const Task = require('../Models/Task');
const authMiddleware = require('../Middleware/authMiddleware');

exports.addTask = [authMiddleware, async (req, res) => {
  const { title } = req.body;

  if (typeof title !== 'string' || !title.trim()) {
    return res.status(400).json({ message: 'A task title is required' });
  }
  if (title.trim().length > 120) {
    return res.status(400).json({ message: 'Task title must be 120 characters or fewer' });
  }

  try {
    const task = await Task.create({
      user: req.user._id,
      title: title.trim(),
    });
    return res.status(201).json(task);
  } catch (_error) {
    return res.status(500).json({ message: 'Unable to create task' });
  }
}];

exports.getTasks = [authMiddleware, async (req, res) => {
  try {
    const tasks = await Task.find({ user: req.user._id }).sort({ createdAt: -1 });
    return res.json(tasks);
  } catch (_error) {
    return res.status(500).json({ message: 'Unable to retrieve tasks' });
  }
}];
