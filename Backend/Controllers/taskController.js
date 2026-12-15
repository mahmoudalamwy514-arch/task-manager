const Task = require('../Models/Task');
const jwt = require('jsonwebtoken');

const auth = (req, res, next) => {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Authentication token is required' });
  }

  const token = header.slice(7);
  try {
    if (!process.env.JWT_SECRET) {
      return res.status(500).json({ message: 'Authentication is not configured' });
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded.id;
    return next();
  } catch (_error) {
    return res.status(401).json({ message: 'Invalid or expired token' });
  }
};

exports.addTask = [auth, async (req, res) => {
  const { title } = req.body;
  if (typeof title !== 'string' || !title.trim()) {
    return res.status(400).json({ message: 'A task title is required' });
  }

  try {
    const task = await Task.create({ user: req.user, title: title.trim() });
    return res.status(201).json(task);
  } catch (err) {
    return res.status(400).json({ message: err.message });
  }
}];

exports.getTasks = [auth, async (req, res) => {
  try {
    const tasks = await Task.find({ user: req.user });
    return res.json(tasks);
  } catch (_error) {
    return res.status(500).json({ message: 'Unable to retrieve tasks' });
  }
}];
