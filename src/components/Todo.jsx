import { useState, useEffect } from "react";
import { Pencil, Trash2, CheckCircle2, XCircle, Sun, Moon } from "lucide-react";

export default function TodoApp() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  });

  const [text, setText] = useState("");
  const [editId, setEditId] = useState(null);
  const [filter, setFilter] = useState("all");
  const [dark, setDark] = useState(false);

  // Save todos to localStorage
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  // Handle add / update
  const handleAddOrUpdate = () => {
    if (!text.trim()) return;

    if (editId) {
      setTodos(
        todos.map((t) => (t.id === editId ? { ...t, text } : t))
      );
      setEditId(null);
    } else {
      setTodos([
        ...todos,
        { id: Date.now(), text, completed: false },
      ]);
    }
    setText("");
  };

  // Edit todo
  const handleEdit = (todo) => {
    setText(todo.text);
    setEditId(todo.id);
  };

  // Delete todo
  const handleDelete = (id) => {
    setTodos(todos.filter((t) => t.id !== id));
  };

  // Toggle complete
  const toggleComplete = (id) => {
    setTodos(
      todos.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  // Filter todos
  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });

  // Theme classes for Tailwind 
  const appBg = dark ? "bg-gray-900 text-white" : "bg-gradient-to-br from-indigo-100 to-purple-200 text-gray-900";
  const cardBg = dark ? "bg-gray-800" : "bg-white";
  const itemBg = dark ? "bg-gray-700" : "bg-indigo-50";

  return (
    <div className={`min-h-screen flex items-center justify-center p-4 ${appBg}`}>
      <div className={`w-full max-w-lg p-6 rounded-2xl shadow-xl ${cardBg}`}>
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">✨ Smart Todo</h1>
          <button
            onClick={() => setDark(!dark)}
            className="p-2 ml-1 rounded-lg bg-indigo-500 text-white hover:scale-105 transition"
          >
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>

        {/* Input */}
        <div className="flex gap-2 mb-4">
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Add a new task..."
            className={`flex-1 px-4 py-2 rounded-xl border focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
              dark ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-300 text-gray-900"
            }`}
          />
          <button
            onClick={handleAddOrUpdate}
            className={`px-5 py-2 rounded-xl text-white font-medium transition ${
              editId ? "bg-green-500 hover:bg-green-600" : "bg-indigo-500 hover:bg-indigo-600"
            }`}
          >
            {editId ? "Update" : "Add"}
          </button>
        </div>

        {/* Filters */}
        <div className="flex justify-center gap-2 mb-4">
          {["all", "active", "completed"].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-1 rounded-full text-sm capitalize transition ${
                filter === f
                  ? "bg-indigo-500 text-white"
                  : dark
                  ? "bg-gray-700 text-white"
                  : "bg-indigo-100 text-white"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Todo List */}
        <ul className="space-y-3 max-h-80 overflow-y-auto">
          {filteredTodos.length === 0 && (
            <p className="text-center text-gray-400">No tasks found</p>
          )}

          {filteredTodos.map((todo) => (
            <li
              key={todo.id}
              className={`flex items-center justify-between p-3 rounded-xl hover:shadow-md transition ${itemBg}`}
            >
              <div className="flex items-center gap-3">
                <button onClick={() => toggleComplete(todo.id)}>
                  {todo.completed ? (
                    <CheckCircle2 className="text-green-500" />
                  ) : (
                    <XCircle className="text-gray-400" />
                  )}
                </button>
                <span className={`${todo.completed ? "line-through opacity-50" : ""}`}>
                  {todo.text}
                </span>
              </div>
              <div className="flex gap-2">
                <button onClick={() => handleEdit(todo)} className="p-2 rounded-lg bg-yellow-100 hover:bg-yellow-200">
                  <Pencil size={16} />
                </button>
                <button onClick={() => handleDelete(todo.id)} className="p-2 rounded-lg bg-red-100 hover:bg-red-200">
                  <Trash2 size={16} />
                </button>
              </div>
            </li>
          ))}
        </ul>

        {/* Footer */}
        <div className="mt-5 text-center text-sm text-gray-500">
          Total: {todos.length} | Completed: {todos.filter((t) => t.completed).length}
        </div>
      </div>
    </div>
  );
}
