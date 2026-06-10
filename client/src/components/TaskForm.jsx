import { useState } from 'react'

export default function TaskForm({ onAdd }) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [dueDate, setDueDate] = useState('')
  const [error, setError] = useState('')
  const [open, setOpen] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    if (title.trim() === '') {
      setError('Title is required')
      return
    }
    onAdd({ title, description, dueDate })
    setTitle('')
    setDescription('')
    setDueDate('')
    setError('')
    setOpen(false)
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm p-4 mb-4">
      {!open ? (
        <button
          onClick={() => setOpen(true)}
          className="w-full text-left text-gray-400 hover:text-gray-600 transition"
        >
          + Add a new task...
        </button>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          {error && <p className="text-red-500 text-sm">{error}</p>}

          <input
            type="text"
            placeholder="Task title *"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            autoFocus
          />

          <textarea
            placeholder="Description (optional)"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            rows={2}
          />

          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <div className="flex gap-2">
            <button
              type="submit"
              className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition"
            >
              Add Task
            </button>
            <button
              type="button"
              onClick={() => { setOpen(false); setError('') }}
              className="bg-gray-100 text-gray-600 px-4 py-2 rounded-lg font-medium hover:bg-gray-200 transition"
            >
              Cancel
            </button>
          </div>
        </form>
      )}
    </div>
  )
}