import "../App.css";

export default function TodoList({ todos, setTodos, setEditIndex }) {
  const handleDelete = (index) => {
    setTodos(todos.filter((_, i) => i !== index));
  };

  return (
    <ul className="todo-list">
      {todos.map((todo, index) => (
        <li key={index} className="todo-item">
          <span>{todo}</span>
          <div className="actions">
            <button onClick={() => setEditIndex(index)} className="edit-btn">
              ✏️
            </button>
            <button onClick={() => handleDelete(index)} className="delete-btn">
              ❌
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}
