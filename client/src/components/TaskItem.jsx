import { useState } from 'react'

export default function TaskItem({ task, onToggle, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false)
  const [editTitle, setEditTitle] = useState(task.title)
  const [editDescription, setEditDescription] = useState(task.description)
  const [editDueDate, setEditDueDate] = useState(task.dueDate || '')
  const [showConfirm, setShowConfirm] = useState(false)

  const isOverdue = task.dueDate && !task.completed && new Date(task.dueDate) < new Date()

  function handleEdit(e) {
    e.preventDefault()
    onEdit(task.id, {
      title: editTitle,
      description: editDescription,
      dueDate: editDueDate
    })
    setIsEditing(false)
  }

  if (isEditing) {
    return (
      <div className="bg-white rounded-2xl shadow-sm p-4 mb-3">
        <form onSubmit={handleEdit} className="flex flex-col gap-3">
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            autoFocus
          />
          <textarea
            value={editDescription}
            onChange={(e) => setEditDescription(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            rows={2}
          />
          <input
            type="date"
            value={editDueDate}
            onChange={(e) => setEditDueDate(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <div className="flex gap-2">
            <button
              type="submit"
              className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition"
            >
              Save
            </button>
            <button
              type="button"
              onClick={() => setIsEditing(false)}
              className="bg-gray-100 text-gray-600 px-4 py-2 rounded-lg font-medium hover:bg-gray-200 transition"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    )
  }

  return (
    <div className={`bg-white rounded-2xl shadow-sm p-4 mb-3 border-l-4 ${
      task.completed ? 'border-green-400' :
      isOverdue ? 'border-red-400' :
      'border-blue-400'
    }`}>

      {/* Delete Confirmation */}
      {showConfirm && (
        <div className="mb-3 p-3 bg-red-50 rounded-lg flex justify-between items-center">
          <p className="text-sm text-red-600 font-medium">Delete this task?</p>
          <div className="flex gap-2">
            <button
              onClick={() => onDelete(task.id)}
              className="bg-red-500 text-white px-3 py-1 rounded text-sm hover:bg-red-600"
            >
              Yes, delete
            </button>
            <button
              onClick={() => setShowConfirm(false)}
              className="bg-gray-200 text-gray-600 px-3 py-1 rounded text-sm hover:bg-gray-300"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      <div className="flex items-start gap-3">
        {/* Checkbox */}
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
          className="mt-1 w-4 h-4 cursor-pointer accent-blue-600"
        />

        {/* Task Content */}
        <div className="flex-1">
          <p className={`font-medium ${task.completed ? 'line-through text-gray-400' : 'text-gray-800'}`}>
            {task.title}
          </p>
          {task.description && (
            <p className="text-sm text-gray-500 mt-1">{task.description}</p>
          )}
          {task.dueDate && (
            <p className={`text-xs mt-1 font-medium ${
              isOverdue ? 'text-red-500' : 'text-gray-400'
            }`}>
              {isOverdue ? '⚠️ Overdue: ' : '📅 Due: '}
              {new Date(task.dueDate).toLocaleDateString()}
            </p>
          )}
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <button
            onClick={() => setIsEditing(true)}
            className="text-gray-400 hover:text-blue-500 text-sm transition"
          >
            ✏️
          </button>
          <button
            onClick={() => setShowConfirm(true)}
            className="text-gray-400 hover:text-red-500 text-sm transition"
          >
            🗑️
          </button>
        </div>
      </div>

    </div>
  )
}