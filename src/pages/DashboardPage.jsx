import { useMemo, useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { useTodos } from "../hooks/useTodos";
import DashboardStats from "../components/dashboard/DashboardStats";
import RecentActivity from "../components/dashboard/RecentActivity";
import TodoForm from "../components/todos/TodoForm";
import TodoToolbar from "../components/todos/TodoToolbar";
import TodoList from "../components/todos/TodoList";
import Alert from "../components/ui/Alert";
import { filterTodos, sortTodos } from "../utils/todoFilters";

export default function DashboardPage() {
  const { user } = useAuth();
  const {
    todos,
    loading,
    error,
    actionError,
    createTodo,
    editTodo,
    removeTodo,
    toggleComplete,
    clearCompleted,
    dismissActionError,
  } = useTodos(user?.uid);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [sortBy, setSortBy] = useState("newest");

  const visibleTodos = useMemo(() => {
    const filtered = filterTodos(todos, {
      search,
      status: statusFilter,
      category: categoryFilter,
      priority: priorityFilter,
    });
    return sortTodos(filtered, sortBy);
  }, [todos, search, statusFilter, categoryFilter, priorityFilter, sortBy]);

  const completedCount = todos.filter((todo) => todo.done).length;
  const displayName = user?.displayName || user?.email?.split("@")[0];

  return (
    <div className="dashboard">
      <header className="page-header">
        <h1>Good {getGreeting()}, {displayName}</h1>
        <p>Here&apos;s an overview of your tasks.</p>
      </header>

      <Alert message={error} />
      <Alert message={actionError} onDismiss={dismissActionError} />

      <DashboardStats todos={todos} />

      <div className="dashboard__grid">
        <section className="panel panel--tasks">
          <h2 className="panel__title">Tasks</h2>
          <TodoForm onSubmit={createTodo} disabled={loading} />
          <TodoToolbar
            search={search}
            onSearchChange={setSearch}
            statusFilter={statusFilter}
            onStatusFilterChange={setStatusFilter}
            categoryFilter={categoryFilter}
            onCategoryFilterChange={setCategoryFilter}
            priorityFilter={priorityFilter}
            onPriorityFilterChange={setPriorityFilter}
            sortBy={sortBy}
            onSortChange={setSortBy}
            disabled={loading}
          />
          <TodoList
            todos={visibleTodos}
            loading={loading}
            hasTodos={todos.length > 0}
            searchQuery={search}
            statusFilter={statusFilter}
            onToggle={toggleComplete}
            onUpdate={editTodo}
            onDelete={removeTodo}
          />
          {!loading && completedCount > 0 && (
            <div className="panel__footer">
              <button
                type="button"
                className="btn btn--ghost btn--sm"
                onClick={clearCompleted}
              >
                Clear completed ({completedCount})
              </button>
            </div>
          )}
        </section>

        <RecentActivity todos={todos} />
      </div>
    </div>
  );
}

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "morning";
  if (hour < 18) return "afternoon";
  return "evening";
}
