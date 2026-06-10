import TaskItem from './TaskItem'

export default function TaskList({ tasks, onToggle, onDelete, onEdit }) {
  if (tasks.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-5xl mb-4">📋</p>
        <p className="text-gray-500 font-medium">No tasks here!</p>
        <p className="text-gray-400 text-sm mt-1">Add a new task to get started.</p>
      </div>
    )
  }

  return (
    <div>
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </div>
  )
}