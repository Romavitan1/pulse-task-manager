import { useState } from "react";

function TodoItem({ todo, onToggleTodo, onDeleteTodo, onEditTodo }) {
  const [editing, setEditing] = useState(false);
  const [text, setText] = useState(todo.text);

  function save() {
    if (text.trim()) onEditTodo(todo.id, text.trim());
    setEditing(false);
  }

  return (
    <div className="todo-item">
      <div className="todo-left">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggleTodo(todo.id)}
        />

        {editing ? (
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            onBlur={save}
            onKeyDown={(e) => e.key === "Enter" && save()}
            autoFocus
          />
        ) : (
          <span
            className={`todo-text ${
              todo.completed ? "completed" : ""
            }`}
            onDoubleClick={() => setEditing(true)}
            style={{ cursor: "pointer" }}
          >
            {todo.text}
          </span>
        )}
      </div>

      <button onClick={() => onDeleteTodo(todo.id)}>✖</button>
    </div>
  );
}

export default TodoItem;
