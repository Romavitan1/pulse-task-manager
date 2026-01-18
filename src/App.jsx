import { useEffect, useState } from "react";
import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";
import FilterBar from "./components/FilterBar";
import TodoFooter from "./components/TodoFooter";

const STORAGE_KEY = "todos";

function App() {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState("all");

  // Load todos
  useEffect(() => {
    const savedTodos = localStorage.getItem(STORAGE_KEY);
    if (savedTodos) setTodos(JSON.parse(savedTodos));
  }, []);

  // Save todos
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }, [todos]);

  function addTodo(text) {
    setTodos([...todos, { id: Date.now(), text, completed: false }]);
  }

  function toggleTodo(id) {
    setTodos(
      todos.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  }

  function deleteTodo(id) {
    setTodos(todos.filter((t) => t.id !== id));
  }

  function editTodo(id, text) {
    setTodos(todos.map((t) => (t.id === id ? { ...t, text } : t)));
  }

  function clearCompleted() {
    setTodos(todos.filter((t) => !t.completed));
  }

  function filteredTodos() {
    if (filter === "active") return todos.filter((t) => !t.completed);
    if (filter === "completed") return todos.filter((t) => t.completed);
    return todos;
  }

  const activeCount = todos.filter((t) => !t.completed).length;
  const hasCompleted = todos.some((t) => t.completed);

  return (
    <div className="app">
      <div className="header">
        <h1>Pulse</h1>
        <span style={{ fontSize: "12px", color: "#9ca3af" }}>
          Focus your tasks
        </span>
      </div>

      <TodoInput onAddTodo={addTodo} />

      <FilterBar currentFilter={filter} onChangeFilter={setFilter} />

      <TodoList
        todos={filteredTodos()}
        onToggleTodo={toggleTodo}
        onDeleteTodo={deleteTodo}
        onEditTodo={editTodo}
      />

      <TodoFooter
        activeCount={activeCount}
        onClearCompleted={clearCompleted}
        showClear={hasCompleted}
      />
    </div>
  );
}

export default App;
