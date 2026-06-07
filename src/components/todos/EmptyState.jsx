function EmptyState({ hasTodos, searchQuery, statusFilter }) {
  if (!hasTodos) {
    return (
      <div className="empty-state" role="status">
        <h3>No tasks yet</h3>
        <p>Add your first task using the form above.</p>
      </div>
    );
  }

  return (
    <div className="empty-state" role="status">
      <h3>No matching tasks</h3>
      <p>
        {searchQuery
          ? `Nothing matches "${searchQuery}".`
          : `No ${statusFilter === "all" ? "" : statusFilter} tasks found.`}
      </p>
    </div>
  );
}

export default EmptyState;
