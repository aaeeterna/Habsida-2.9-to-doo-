const FILTERS = [
  { value: "all", label: "All" },
  { value: "active", label: "Active" },
  { value: "completed", label: "Completed" },
];

function TaskFilter({ filter = "all", onChange }) {
  return (
    <ul className="filters">
      {FILTERS.map(({ value, label }) => (
        <li key={value}>
          <button
            className={filter === value ? "selected" : ""}
            onClick={() => onChange(value)}
          >
            {label}
          </button>
        </li>
      ))}
    </ul>
  );
}

export default TaskFilter;
