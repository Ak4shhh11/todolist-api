const express = require('express');
const app = express();
const PORT = 3000;

// Middleware untuk parsing JSON
app.use(express.json());

// Penyimpanan sementara dalam array of objects
let tasks = [
  { id: 1, title: "express.js", completed: false },
  { id: 2, title: "project todolist-api", completed: false }
];

// === ROUTES ===

// 1️⃣ POST /tasks → Tambah tugas baru
app.post('/tasks', (req, res) => {
  const { title, completed } = req.body;
  const newTask = {
    id: tasks.length + 1,
    title,
    completed: completed || false
  };
  tasks.push(newTask);
  res.status(201).json(newTask);
});

// 2️⃣ GET /tasks → Lihat semua tugas
app.get('/tasks', (req, res) => {
  res.json(tasks);
});

// 3️⃣ GET /tasks/:id → Lihat tugas berdasarkan ID
app.get('/tasks/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const task = tasks.find(t => t.id === id);
  if (!task) return res.status(404).json({ message: "Tugas tidak ditemukan" });
  res.json(task);
});

// 4️⃣ PUT /tasks/:id → Update tugas berdasarkan ID
app.put('/tasks/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const { title, completed } = req.body;
  const task = tasks.find(t => t.id === id);

  if (!task) return res.status(404).json({ message: "Tugas tidak ditemukan" });

  task.title = title !== undefined ? title : task.title;
  task.completed = completed !== undefined ? completed : task.completed;

  res.json(task);
});

// 5️⃣ DELETE /tasks/:id → Hapus tugas berdasarkan ID
app.delete('/tasks/:id', (req, res) => {
  const id = parseInt(req.params.id);
  tasks = tasks.filter(t => t.id !== id);
  res.json({ message: `Tugas dengan ID ${id} telah dihapus` });
});

// Jalankan server
app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});

app.get('/', (req, res) => {
  res.send("✅ To-Do List API berjalan dengan Express.js — dibuat oleh Daffa Putra Rusnadi");
});