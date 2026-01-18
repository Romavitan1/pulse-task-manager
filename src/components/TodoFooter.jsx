function TodoFooter({ activeCount, onClearCompleted, showClear }) {
  return (
    <div className="footer">
      <span>
        <strong>{activeCount}</strong> tasks left
      </span>

      {showClear && (
        <button className="ghost" onClick={onClearCompleted}>
          Clear completed
        </button>
      )}
    </div>
  );
}

export default TodoFooter;
