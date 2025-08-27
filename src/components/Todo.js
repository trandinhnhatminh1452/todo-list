import React, { useState } from "react";
import TodoForm from "./TodoForm";
import { RiCloseCircleLine } from "react-icons/ri";
import { TiEdit } from "react-icons/ti";

function Todo({ todos, completeTodo, removeTodo, updateTodo }) {
  const [edit, setEdit] = useState({
    id: null,
    value: "",
  });

  const submitUpdate = (value) => {
    updateTodo(edit.id, value);
    setEdit({ id: null, value: "" });
  };
  if (edit.id) {
    return <TodoForm edit={edit} onSubmit={submitUpdate} />;
  }

  return todos.map((todo, index) => (
    <div
      className={todo.isComplete ? "todo-row complete" : "todo-row"}
      key={index}
      onClick={() => completeTodo(todo.id)}
    >
      <div key={todo.id}>
        <h2>{todo.text}</h2>
      </div>
      <div className="icons">
        <RiCloseCircleLine
          onClick={(e) => {
            e.stopPropagation();
            removeTodo(todo.id);
          }}
          className="delete-icon"
        />
        <TiEdit
          onClick={(e) => {
            e.stopPropagation();
            setEdit({ id: todo.id, value: todo.text });
          }}
          className="update-icon"
        />
      </div>
    </div>
  ));
}

export default Todo;
