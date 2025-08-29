import React, { useState } from "react";
import { useAuth0 } from "@auth0/auth0-react";

function App() {
  const { loginWithRedirect, logout, user, isAuthenticated, isLoading } = useAuth0();
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");

  const addTask = () => {
    if (input.trim() === "") return;
    setTasks([...tasks, input]);
    setInput("");
  };

  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  if (isLoading) return <h2>Loading...</h2>;

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      {!isAuthenticated ? (
        <>
          <h1>Welcome to TaskMaster</h1>
          <button onClick={() => loginWithRedirect()}>Log In</button>
        </>
      ) : (
        <>
          <h2>Hello, {user.name} 👋</h2>
          <button
            onClick={() => logout({ logoutParams: { returnTo: window.location.origin } })}
            style={{ marginBottom: "20px" }}
          >
            Log Out
          </button>

          <h1>📝 TaskMaster - To Do List</h1>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Enter task"
          />
          <button onClick={addTask}>Add Task</button>

          <ul style={{ listStyle: "none", padding: 0 }}>
            {tasks.map((task, index) => (
              <li key={index} style={{ margin: "10px 0" }}>
                {task}{" "}
                <button
                  onClick={() => deleteTask(index)}
                  style={{ color: "red", marginLeft: "10px" }}
                >
                  X
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

export default App;
