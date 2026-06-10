export default function FilterBar({ filter, setFilter }) {
  const filters = ['All', 'Active', 'Completed']

  return (
    <div className="flex gap-2 mb-4">
      {filters.map((f) => (
        <button
          key={f}
          onClick={() => setFilter(f)}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition
            ${filter === f
              ? 'bg-blue-600 text-white'
              : 'bg-white text-gray-600 hover:bg-gray-100 shadow-sm'
            }`}
        >
          {f}
        </button>
      ))}
    </div>
  )
}