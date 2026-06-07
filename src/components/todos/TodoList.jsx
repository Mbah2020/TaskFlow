import TodoItem from "./TodoItem";
import EmptyState from "./EmptyState";
import LoadingSpinner from "../ui/LoadingSpinner";

export default function TodoList({
  todos,
  loading,
  hasTodos,
  searchQuery,
  statusFilter,
  onToggle,
  onUpdate,
  onDelete,
}) {
  if (loading) {
    return <LoadingSpinner label="Loading tasks..." />;
  }

  if (todos.length === 0) {
    return (
      <EmptyState
        hasTodos={hasTodos}
        searchQuery={searchQuery}
        statusFilter={statusFilter}
      />
    );
  }

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onUpdate={onUpdate}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}
