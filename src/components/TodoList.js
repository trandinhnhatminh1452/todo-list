import { useState } from "react";
import TodoForm from "./TodoForm";
import Todo from "./Todo";

function TodoList({}) {
  const [todos, setTodos] = useState([]);

  const addTodo = (todo) => {
    if (!todo.text || /^\s*$/.test(todo.text)) {
      return;
    }
    setTodos([todo, ...todos]);
    console.log("Todo added:", todos);
  };

  const completeTodo = (id) => {
    let updatedTodos = todos.map((todo) => {
      if (todo.id === id) {
        todo.isComplete = !todo.isComplete;
      }
      return todo;
    });
    setTodos(updatedTodos);
  };

  const removeTodo = (id) => {
    let removeArr = todos.filter((todo) => todo.id !== id);
    setTodos(removeArr);
  };

  const updateTodo = (id, newValue) => {
    if (!newValue || /^\s*$/.test(newValue)) {
      return;
    }
    setTodos((prev) =>
      prev.map((todo) => (todo.id === id ? { ...todo, text: newValue } : todo))
    );
  };

  return (
    <div>
      <h1>What's plan</h1>
      <TodoForm onSubmit={addTodo} />
      <Todo
        todos={todos}
        completeTodo={completeTodo}
        removeTodo={removeTodo}
        updateTodo={updateTodo}
      />
    </div>
  );
}

export default TodoList;
