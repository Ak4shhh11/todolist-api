const express = require('express');
const router = express.Router();

let tasks = [
  { id: 1, title: "Belajar Express.js", completed: false },
  { id: 2, title: "Kerjain tugas kampus", completed: false }
];

router.use(express.json());

// POST
router.post('/', (req, res) => {
  const { title, completed } = req.body;
  const newTask = { id: tasks.length + 1, title, completed: completed || false };
  tasks.push(newTask);
  res.status(201).json(newTask);
});

// GET semua
router.get('/', (req, res) => res.json(tasks));

// GET by id
router.get('/:id', (req, res) => {
  const task = tasks.find(t => t.id === parseInt(req.params.id));
  if (!task) return res.status(404).json({ message: "Tugas tidak ditemukan" });
  res.json(task);
});

// PUT
router.put('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const { title, completed } = req.body;
  const task = tasks.find(t => t.id === id);
  if (!task) return res.status(404).json({ message: "Tugas tidak ditemukan" });
  task.title = title ?? task.title;
  task.completed = completed ?? task.completed;
  res.json(task);
});

// DELETE
router.delete('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  tasks = tasks.filter(t => t.id !== id);
  res.json({ message: `Tugas dengan ID ${id} telah dihapus` });
});

module.exports = router;
