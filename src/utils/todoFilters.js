import { PRIORITY_ORDER } from "./constants";

export function filterTodos(todos, { search, status, category, priority }) {
  const query = search.trim().toLowerCase();

  return todos.filter((todo) => {
    const matchesSearch = !query || todo.text.toLowerCase().includes(query);
    const matchesStatus =
      status === "all" ||
      (status === "active" && !todo.done) ||
      (status === "completed" && todo.done);
    const matchesCategory = category === "all" || todo.category === category;
    const matchesPriority = priority === "all" || todo.priority === priority;

    return matchesSearch && matchesStatus && matchesCategory && matchesPriority;
  });
}

export function sortTodos(todos, sortBy) {
  const sorted = [...todos];

  switch (sortBy) {
    case "oldest":
      return sorted.sort((a, b) => a.createdAt - b.createdAt);
    case "dueDate":
      return sorted.sort((a, b) => {
        if (!a.dueDate && !b.dueDate) return b.createdAt - a.createdAt;
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;
        return a.dueDate.localeCompare(b.dueDate);
      });
    case "priority":
      return sorted.sort((a, b) => {
        const diff = PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority];
        return diff !== 0 ? diff : b.createdAt - a.createdAt;
      });
    case "alphabetical":
      return sorted.sort((a, b) => a.text.localeCompare(b.text));
    case "newest":
    default:
      return sorted.sort((a, b) => b.createdAt - a.createdAt);
  }
}

export function getTodoStats(todos) {
  const active = todos.filter((t) => !t.done).length;
  const completed = todos.filter((t) => t.done).length;
  const overdue = todos.filter(
    (t) => t.dueDate && !t.done && t.dueDate < getTodayString()
  ).length;
  const dueToday = todos.filter(
    (t) => t.dueDate && !t.done && t.dueDate === getTodayString()
  ).length;

  return { total: todos.length, active, completed, overdue, dueToday };
}

function getTodayString() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function getRecentActivity(todos, limit = 5) {
  return [...todos]
    .sort((a, b) => b.updatedAt - a.updatedAt)
    .slice(0, limit)
    .map((todo) => ({
      id: todo.id,
      text: todo.text,
      done: todo.done,
      updatedAt: todo.updatedAt,
      createdAt: todo.createdAt,
    }));
}
