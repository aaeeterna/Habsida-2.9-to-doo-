import TaskFilter from "./TaskFilter";

function Footer({ activeCount, filter, onFilterChange, onClearCompleted }) {
  return (
    <footer className="footer">
      <span className="todo-count">{activeCount} items left</span>

      <TaskFilter filter={filter} onChange={onFilterChange} />

      <button className="clear-completed" onClick={onClearCompleted}>
        Clear completed
      </button>
    </footer>
  );
}

export default Footer;
