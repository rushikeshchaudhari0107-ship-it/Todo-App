import { useState, useEffect } from "react";
import UsersPage from "./pages/UsersPage";
import TasksPage from "./pages/TasksPage";
import Navbar from "./components/Navbar";

function App() {
  const [users, setUsers] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [page, setPage] = useState("users");

  // Load data from localStorage
  useEffect(() => {
    const savedUsers = JSON.parse(localStorage.getItem("users")) || [];
    const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
    setUsers(savedUsers);
    setTasks(savedTasks);
  }, []);

  // Save data to localStorage
  useEffect(() => {
    localStorage.setItem("users", JSON.stringify(users));
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [users, tasks]);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Todo App</h1>

      <Navbar setPage={setPage} />

      {page === "users" && (
        <UsersPage users={users} setUsers={setUsers} />
      )}

      {page === "tasks" && (
        <TasksPage
          users={users}
          tasks={tasks}
          setTasks={setTasks}
        />
      )}
    </div>
  );
}

export default App;