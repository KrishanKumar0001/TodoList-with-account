import { useState, useEffect } from "react";
import TodoForm from "./Components/TodoForm";
import TodoList from "./Components/Todolist";
import Login from "./components/Login";
import Signup from "./components/Signup";
import "./App.css";

export default function App() {
  const [todos, setTodos] = useState([]);
  const [editIndex, setEditIndex] = useState(null);
  const [user, setUser] = useState(null);
  const [showSignup, setShowSignup] = useState(false);

  // ✅ On app load → restore logged-in user & their todos
  useEffect(() => {
    const loggedUser = JSON.parse(localStorage.getItem("user"));
    if (loggedUser) {
      setUser(loggedUser);
      setTodos(loggedUser.todos || []);
    }
  }, []);

  // ✅ Whenever todos change → update current user + users list
  useEffect(() => {
    if (!user) return;

    const updatedUser = { ...user, todos };
    setUser(updatedUser);

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const updatedUsers = users.map((u) =>
      u.email === updatedUser.email ? updatedUser : u
    );

    localStorage.setItem("users", JSON.stringify(updatedUsers));
    localStorage.setItem("user", JSON.stringify(updatedUser));
  }, [todos]);

  // ✅ Logout
  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("user"); // keep users for next login
    setTodos([]);
  };

  if (!user) {
    return showSignup ? (
      <Signup setUser={setUser} setShowSignup={setShowSignup} />
    ) : (
      <Login setUser={setUser} setShowSignup={setShowSignup} />
    );
  }

  return (
    <div className="app-container">
      <div className="header">
        <h1 className="title">📝 To-Do List</h1>
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>

      <TodoForm
        todos={todos}
        setTodos={setTodos}
        editIndex={editIndex}
        setEditIndex={setEditIndex}
      />
      <TodoList todos={todos} setTodos={setTodos} setEditIndex={setEditIndex} />
    </div>
  );
}
