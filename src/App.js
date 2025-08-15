import React, { useState } from "react";
import TodoList from "./ToDoList";
import "./App.css";

function App() {
  const [feature, setFeature] = useState(null); // no feature selected at start

  const switcher = (name) => {
    setFeature((prev) => (prev === name ? null : name)); // switch between open/closed
  };

 return (
    <div>
      {/* Navigation */}
      <nav>
        <button onClick={() => switcher("todo")}>📝 To-Do List</button>
        {/* Later you can add more buttons for other features here */}
      </nav>

      {/* Feature content */}
      <div className="container">
        {feature === "todo" && (
          <div className="todo-card">
            <TodoList />
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
