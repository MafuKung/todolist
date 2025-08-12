export default function Home() {
  return (
    <main className="p-6 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">ToDo List</h1>

      {/* Form Create Task */}
      <form className="mb-6 flex gap-2">
        <input
          type="text"
          placeholder="Task title"
          className="border p-2 flex-1"
        />
        <button type="submit" className="bg-blue-500 text-white px-4 py-2">
          Add
        </button>
      </form>

      {/* Filter/Sort Controls */}
      <div className="flex gap-4 mb-4">
        <select className="border p-2">
          <option value="all">All</option>
          <option value="done">Done</option>
          <option value="undone">Undone</option>
        </select>
        <select className="border p-2">
          <option value="createdAt_desc">Newest</option>
          <option value="createdAt_asc">Oldest</option>
        </select>
      </div>

      {/* Task List */}
      <ul className="space-y-2">
        <li className="border p-2 flex justify-between">
          <span>Sample task</span>
          <div className="flex gap-2">
            <button className="text-green-600">✔</button>
            <button className="text-blue-600">✎</button>
            <button className="text-red-600">🗑</button>
          </div>
        </li>
      </ul>
    </main>
  );
}
