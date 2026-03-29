import { useState } from "react";

function TasksPage({ users, tasks, setTasks }) {
  const [task, setTask] = useState("");
  const [userId, setUserId] = useState("");

  const addTask = () => {
    if (!task || !userId) return;

    setTasks([
      ...tasks,
      {
        id: Date.now(),
        task,
        userId,
      },
    ]);

    setTask("");
  };

  return (
    <div>
      <h2>Assign Task</h2>

      <input
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Enter task"
      />

      <select onChange={(e) => setUserId(e.target.value)}>
        <option value="">Select User</option>
        {users.map((u) => (
          <option key={u.id} value={u.id}>
            {u.name}
          </option>
        ))}
      </select>

      <button onClick={addTask}>Assign</button>

      <ul>
        {tasks.map((t) => {
          const user = users.find((u) => u.id == t.userId);

          return (
            <li key={t.id}>
              {t.task} → {user ? user.name : "Unknown"}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default TasksPage;