import { useEffect, useRef, useState } from "react";
import {
  CATEGORIES,
  CATEGORY_LABELS,
  PRIORITIES,
  PRIORITY_LABELS,
} from "../../utils/constants";
import { formatDate, isOverdue } from "../../utils/formatDate";

export default function TodoItem({ todo, onToggle, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({
    text: todo.text,
    category: todo.category,
    priority: todo.priority,
    dueDate: todo.dueDate || "",
  });
  const inputRef = useRef(null);

  useEffect(() => {
    if (editing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [editing]);

  const overdue = isOverdue(todo.dueDate, todo.done);

  const startEdit = () => {
    setForm({
      text: todo.text,
      category: todo.category,
      priority: todo.priority,
      dueDate: todo.dueDate || "",
    });
    setEditing(true);
  };

  const cancelEdit = () => {
    setEditing(false);
  };

  const saveEdit = async () => {
    const trimmed = form.text.trim();
    if (!trimmed) return;

    await onUpdate(todo.id, {
      text: trimmed,
      category: form.category,
      priority: form.priority,
      dueDate: form.dueDate || null,
    });
    setEditing(false);
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter") saveEdit();
    if (event.key === "Escape") cancelEdit();
  };

  return (
    <li className={`todo-item ${todo.done ? "todo-item--done" : ""} ${overdue ? "todo-item--overdue" : ""}`}>
      <label className="todo-item__check" aria-label={`Mark "${todo.text}" as ${todo.done ? "incomplete" : "complete"}`}>
        <input
          type="checkbox"
          checked={todo.done}
          onChange={() => onToggle(todo)}
          className="todo-item__checkbox"
        />
        <span className="todo-item__checkmark" aria-hidden="true" />
      </label>

      <div className="todo-item__body">
        {editing ? (
          <div className="todo-item__edit">
            <input
              ref={inputRef}
              type="text"
              className="input"
              value={form.text}
              onChange={(e) => setForm((prev) => ({ ...prev, text: e.target.value }))}
              onKeyDown={handleKeyDown}
              maxLength={120}
              aria-label="Edit task title"
            />
            <div className="todo-item__edit-meta">
              <select
                className="select"
                value={form.category}
                onChange={(e) => setForm((prev) => ({ ...prev, category: e.target.value }))}
                aria-label="Edit category"
              >
                {CATEGORIES.map(({ value, label }) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
              <select
                className="select"
                value={form.priority}
                onChange={(e) => setForm((prev) => ({ ...prev, priority: e.target.value }))}
                aria-label="Edit priority"
              >
                {PRIORITIES.map(({ value, label }) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
              <input
                type="date"
                className="input input--date"
                value={form.dueDate}
                onChange={(e) => setForm((prev) => ({ ...prev, dueDate: e.target.value }))}
                aria-label="Edit due date"
              />
            </div>
          </div>
        ) : (
          <>
            <span className="todo-item__text">{todo.text}</span>
            <div className="todo-item__meta">
              <span className={`badge badge--category badge--${todo.category}`}>
                {CATEGORY_LABELS[todo.category]}
              </span>
              <span className={`badge badge--priority badge--${todo.priority}`}>
                {PRIORITY_LABELS[todo.priority]}
              </span>
              {todo.dueDate && (
                <span className={`badge badge--due ${overdue ? "badge--overdue" : ""}`}>
                  {formatDate(todo.dueDate)}
                </span>
              )}
            </div>
          </>
        )}
      </div>

      <div className="todo-item__actions">
        {editing ? (
          <>
            <button type="button" className="btn btn--ghost btn--sm" onClick={saveEdit}>
              Save
            </button>
            <button type="button" className="btn btn--ghost btn--sm" onClick={cancelEdit}>
              Cancel
            </button>
          </>
        ) : (
          <>
            <button
              type="button"
              className="btn btn--icon"
              onClick={startEdit}
              aria-label={`Edit "${todo.text}"`}
              disabled={todo.done}
            >
              Edit
            </button>
            <button
              type="button"
              className="btn btn--icon btn--danger"
              onClick={() => onDelete(todo.id)}
              aria-label={`Delete "${todo.text}"`}
            >
              Delete
            </button>
          </>
        )}
      </div>
    </li>
  );
}
