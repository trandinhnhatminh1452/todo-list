import React from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import "./App.css";

function App() {
  return (
    <div className="todo-app">
      <h1>To do list</h1>

      <TodoList />
    </div>
  );
}

export default App;
