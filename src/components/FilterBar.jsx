function FilterBar({ currentFilter, onChangeFilter }) {
  return (
    <div className="filters">
      {["all", "active", "completed"].map((f) => (
        <button
          key={f}
          className={currentFilter === f ? "active" : ""}
          onClick={() => onChangeFilter(f)}
        >
          {f}
        </button>
      ))}
    </div>
  );
}

export default FilterBar;
