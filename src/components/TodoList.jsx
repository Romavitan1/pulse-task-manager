import TodoItem from "./TodoItem";

function TodoList({ todos, onToggleTodo, onDeleteTodo, onEditTodo }) {
  if (todos.length === 0) {
    return (
      <div className="empty">
        <div className="icon">📝</div>
        <div className="title">No tasks yet</div>
        <div className="subtitle">
          Add your first task above and get started
        </div>
      </div>
    );
  }

  return (
    <div style={{ marginTop: "12px" }}>
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggleTodo={onToggleTodo}
          onDeleteTodo={onDeleteTodo}
          onEditTodo={onEditTodo}
        />
      ))}
    </div>
  );
}

export default TodoList;
