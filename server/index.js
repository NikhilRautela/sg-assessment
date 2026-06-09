const express = require('express')
const cors = require('cors')
require('dotenv').config()

const app = express()

app.use(cors())
app.use(express.json())

// In-memory storage (no database needed for this assessment)
let tasks = []
let nextId = 1

// GET all tasks - sorted by creation date (newest first)
app.get('/api/tasks', (req, res) => {
  const sorted = [...tasks].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
  res.json(sorted)
})

// POST create a task
app.post('/api/tasks', (req, res) => {
  const { title, description, dueDate } = req.body
  if (!title || title.trim() === '') {
    return res.status(400).json({ message: 'Title is required' })
  }
  const newTask = {
    id: nextId++,
    title: title.trim(),
    description: description || '',
    dueDate: dueDate || null,
    completed: false,
    createdAt: new Date().toISOString()
  }
  tasks.push(newTask)
  res.status(201).json(newTask)
})

// PUT edit a task
app.put('/api/tasks/:id', (req, res) => {
  const id = parseInt(req.params.id)
  const { title, description, dueDate } = req.body
  const task = tasks.find(t => t.id === id)
  if (!task) return res.status(404).json({ message: 'Task not found' })
  if (title !== undefined) task.title = title.trim()
  if (description !== undefined) task.description = description
  if (dueDate !== undefined) task.dueDate = dueDate
  res.json(task)
})

// PATCH toggle complete/incomplete
app.patch('/api/tasks/:id/toggle', (req, res) => {
  const id = parseInt(req.params.id)
  const task = tasks.find(t => t.id === id)
  if (!task) return res.status(404).json({ message: 'Task not found' })
  task.completed = !task.completed
  res.json(task)
})

// DELETE a task
app.delete('/api/tasks/:id', (req, res) => {
  const id = parseInt(req.params.id)
  const index = tasks.findIndex(t => t.id === id)
  if (index === -1) return res.status(404).json({ message: 'Task not found' })
  tasks.splice(index, 1)
  res.json({ message: 'Task deleted' })
})

const PORT = process.env.PORT || 5000
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})