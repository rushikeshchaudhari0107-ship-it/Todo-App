import { useState } from "react";

function UsersPage({ users, setUsers }) {
  const [name, setName] = useState("");

  const addUser = () => {
    if (!name) return;
    setUsers([...users, { id: Date.now(), name }]);
    setName("");
  };

  return (
    <div>
      <h2>Add User</h2>

      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter name"
      />

      <button onClick={addUser}>Add</button>

      <ul>
        {users.map((u) => (
          <li key={u.id}>{u.name}</li>
        ))}
      </ul>
    </div>
  );
}

export default UsersPage;