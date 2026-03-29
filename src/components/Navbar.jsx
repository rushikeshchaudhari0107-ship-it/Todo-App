function Navbar({ setPage }) {
  return (
    <div>
      <button onClick={() => setPage("users")}>Users</button>
      <button onClick={() => setPage("tasks")}>Tasks</button>
    </div>
  );
}

export default Navbar;