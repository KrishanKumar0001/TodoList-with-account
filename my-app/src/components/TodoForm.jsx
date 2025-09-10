import { useState, useEffect } from "react";
import "../App.css";

export default function TodoForm({ todos, setTodos, editIndex, setEditIndex }) {
  const [input, setInput] = useState("");

  useEffect(() => {
    if (editIndex !== null) setInput(todos[editIndex]);
  }, [editIndex, todos]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    if (editIndex !== null) {
      const updated = [...todos];
      updated[editIndex] = input;
      setTodos(updated);
      setEditIndex(null);
    } else {
      setTodos([...todos, input]);
    }
    setInput("");
  };

  return (
    <form onSubmit={handleSubmit} className="todo-form">
      <input
        type="text"
        placeholder="Enter a task..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        className="todo-input"
      />
      <button type="submit" className="todo-btn">
        {editIndex !== null ? "Update" : "Add"}
      </button>
    </form>
  );
}
