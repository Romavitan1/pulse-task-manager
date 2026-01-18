import { useState } from "react";

function TodoInput({ onAddTodo }) {
  const [text, setText] = useState("");

  function handleAdd() {
    const trimmed = text.trim();
    if (trimmed === "") return;
    onAddTodo(trimmed);
    setText("");
  }

  function handleKeyDown(e) {
    if (e.key === "Enter" || e.code === "Enter") {
      e.preventDefault();
      handleAdd();
    }
  }

  return (
    <div className="row">
      <input
        type="text"
        value={text}
        placeholder="Add a new task..."
        onChange={(e) => setText(e.target.value)}
        onKeyDown={handleKeyDown}
      />
      <button className="primary" onClick={handleAdd}>
        Add
      </button>
    </div>
  );
}

export default TodoInput;
