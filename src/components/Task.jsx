import { useState, useEffect } from "react";
import { formatDistanceToNow } from "date-fns";

function Task({
  id,
  title,
  createdAt,
  completed = false,
  editing = false,
  onToggle,
  onDelete,
  onStartEdit,
  onCancelEdit,
  onUpdateTitle,
}) {
  const [draft, setDraft] = useState(title);
  const [, setTick] = useState(0);

  useEffect(() => {
    const timerId = setInterval(() => setTick((t) => t + 1), 5000);
    return () => clearInterval(timerId);
  }, []);

  const created = formatDistanceToNow(createdAt, {
    addSuffix: true,
    includeSeconds: true,
  });

  const handleEditClick = () => {
    setDraft(title);
    onStartEdit(id);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      const newTitle = draft.trim();
      if (newTitle) {
        onUpdateTitle(id, newTitle);
      } else {
        onCancelEdit(id);
      }
    }
    if (e.key === "Escape") {
      onCancelEdit(id);
    }
  };

  return (
    <li
      className={`${completed ? "completed" : ""} ${editing ? "editing" : ""}`}
    >
      <div className="view">
        <input
          className="toggle"
          type="checkbox"
          checked={completed}
          onChange={() => onToggle(id)}
        />

        <label>
          <span className="description">{title}</span>
          <span className="created">created {created}</span>
        </label>

        <button className="icon icon-edit" onClick={handleEditClick} />
        <button className="icon icon-destroy" onClick={() => onDelete(id)} />
      </div>

      {editing && (
        <input
          type="text"
          className="edit"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={handleKeyDown}
          autoFocus
        />
      )}
    </li>
  );
}

export default Task;
