const express = require('express');
const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'Welcome to AutoTrack Pro API' });
});

const tasks = [];
let nextId = 1;

app.post('/tasks', (req, res) => {
  const { title } = req.body;
  if (!title) {
    return res.status(400).json({ message: 'Title is required' });
  }
  const task = { id: nextId++, title, status: 'open' };
  tasks.push(task);
  res.status(201).json(task);
});

app.get('/tasks', (req, res) => {
  res.status(200).json(tasks);
});

app.get('/tasks/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const task = tasks.find(t => t.id === id);
  if (!task) {
    return res.status(404).json({ message: 'Task not found' });
  }
  res.status(200).json(task);
});

const PORT = 3000;

if (require.main === module) {
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`AutoTrack API running on port ${PORT}`);
  });
}

module.exports = app;
