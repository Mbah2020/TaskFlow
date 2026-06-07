import { useState } from "react";
import { CATEGORIES, PRIORITIES } from "../../utils/constants";
import { validateTodo } from "../../utils/validation";

const initialForm = {
  text: "",
  category: "daily",
  priority: "medium",
  dueDate: "",
};

export default function TodoForm({ onSubmit, disabled }) {
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setError(null);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const errors = validateTodo(form);
    if (errors.text) {
      setError(errors.text);
      return;
    }

    setSubmitting(true);
    await onSubmit({
      text: form.text,
      category: form.category,
      priority: form.priority,
      dueDate: form.dueDate || null,
    });
    setForm(initialForm);
    setSubmitting(false);
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit} aria-label="Add new task">
      <div className="todo-form__row">
        <input
          type="text"
          name="text"
          className="input"
          placeholder="What needs to be done?"
          value={form.text}
          onChange={handleChange}
          maxLength={120}
          disabled={disabled || submitting}
          aria-label="Task title"
        />
        <button
          type="submit"
          className="btn btn--primary"
          disabled={disabled || submitting || !form.text.trim()}
        >
          Add task
        </button>
      </div>

      <div className="todo-form__meta">
        <select
          name="category"
          className="select"
          value={form.category}
          onChange={handleChange}
          disabled={disabled || submitting}
          aria-label="Category"
        >
          {CATEGORIES.map(({ value, label }) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>

        <select
          name="priority"
          className="select"
          value={form.priority}
          onChange={handleChange}
          disabled={disabled || submitting}
          aria-label="Priority"
        >
          {PRIORITIES.map(({ value, label }) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>

        <input
          type="date"
          name="dueDate"
          className="input input--date"
          value={form.dueDate}
          onChange={handleChange}
          disabled={disabled || submitting}
          aria-label="Due date"
        />
      </div>

      {error && (
        <p className="field__error" role="alert">
          {error}
        </p>
      )}
    </form>
  );
}
