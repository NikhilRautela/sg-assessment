import { useState, useEffect } from 'react'
import axios from 'axios'
import TaskForm from './components/TaskForm'
import TaskList from './components/TaskList'
import FilterBar from './components/FilterBar'

const API = 'https://sg-assessment-backend.onrender.com'

export default function App() {
  const [tasks, setTasks] = useState([])
  const [filter, setFilter] = useState('All')

  useEffect(() => {
    fetchTasks()
  }, [])

  function fetchTasks() {
    axios.get(`${API}/api/tasks`)
      .then((res) => setTasks(res.data))
      .catch((err) => console.log(err))
  }

  function addTask(taskData) {
    axios.post(`${API}/api/tasks`, taskData)
      .then((res) => setTasks([res.data, ...tasks]))
      .catch((err) => console.log(err))
  }

  function toggleTask(id) {
    axios.patch(`${API}/api/tasks/${id}/toggle`)
      .then((res) => {
        setTasks(tasks.map(t => t.id === id ? res.data : t))
      })
  }

  function deleteTask(id) {
    axios.delete(`${API}/api/tasks/${id}`)
      .then(() => setTasks(tasks.filter(t => t.id !== id)))
  }

  function editTask(id, updatedData) {
    axios.put(`${API}/api/tasks/${id}`, updatedData)
      .then((res) => {
        setTasks(tasks.map(t => t.id === id ? res.data : t))
      })
  }

  const filteredTasks = tasks.filter(task => {
    if (filter === 'Active') return !task.completed
    if (filter === 'Completed') return task.completed
    return true
  })

  const activeCount = tasks.filter(t => !t.completed).length
  const completedCount = tasks.filter(t => t.completed).length

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-2xl mx-auto px-4 py-8">

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Task Manager</h1>
          <p className="text-gray-500 mt-1">Stay organised and get things done</p>
        </div>

        {/* Stats */}
        <div className="flex gap-4 mb-6">
          <div className="bg-white rounded-xl shadow-sm px-4 py-3 flex-1 text-center">
            <p className="text-2xl font-bold text-blue-600">{activeCount}</p>
            <p className="text-sm text-gray-500">Active</p>
          </div>
          <div className="bg-white rounded-xl shadow-sm px-4 py-3 flex-1 text-center">
            <p className="text-2xl font-bold text-green-600">{completedCount}</p>
            <p className="text-sm text-gray-500">Completed</p>
          </div>
        </div>

        {/* Add Task Form */}
        <TaskForm onAdd={addTask} />

        {/* Filter Bar */}
        <FilterBar filter={filter} setFilter={setFilter} />

        {/* Task List */}
        <TaskList
          tasks={filteredTasks}
          onToggle={toggleTask}
          onDelete={deleteTask}
          onEdit={editTask}
        />

      </div>
    </div>
  )
}