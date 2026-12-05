import TaskFilter from "./TaskFilter";

function Footer({
  activeCount = 0,
  filter = "all",
  onFilterChange,
  onClearCompleted,
}) {
  return (
    <footer className="footer">
      <span className="todo-count">
        {activeCount} {activeCount === 1 ? "item" : "items"} left
      </span>

      <TaskFilter filter={filter} onChange={onFilterChange} />

      <button className="clear-completed" onClick={onClearCompleted}>
        Clear completed
      </button>
    </footer>
  );
}

export default Footer;
