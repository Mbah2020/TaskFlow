import {
  CATEGORIES,
  PRIORITIES,
  SORT_OPTIONS,
  STATUS_FILTERS,
} from "../../utils/constants";

export default function TodoToolbar({
  search,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  categoryFilter,
  onCategoryFilterChange,
  priorityFilter,
  onPriorityFilterChange,
  sortBy,
  onSortChange,
  disabled,
}) {
  return (
    <div className="todo-toolbar" aria-label="Filter and sort tasks">
      <div className="todo-toolbar__search">
        <input
          type="search"
          className="input"
          placeholder="Search tasks..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          disabled={disabled}
          aria-label="Search tasks"
        />
      </div>

      <div className="filter-group" role="group" aria-label="Status filter">
        {STATUS_FILTERS.map(({ value, label }) => (
          <button
            key={value}
            type="button"
            className={`filter-btn ${statusFilter === value ? "filter-btn--active" : ""}`}
            onClick={() => onStatusFilterChange(value)}
            aria-pressed={statusFilter === value}
            disabled={disabled}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="todo-toolbar__selects">
        <select
          className="select"
          value={categoryFilter}
          onChange={(e) => onCategoryFilterChange(e.target.value)}
          disabled={disabled}
          aria-label="Filter by category"
        >
          <option value="all">All categories</option>
          {CATEGORIES.map(({ value, label }) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>

        <select
          className="select"
          value={priorityFilter}
          onChange={(e) => onPriorityFilterChange(e.target.value)}
          disabled={disabled}
          aria-label="Filter by priority"
        >
          <option value="all">All priorities</option>
          {PRIORITIES.map(({ value, label }) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>

        <select
          className="select"
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value)}
          disabled={disabled}
          aria-label="Sort tasks"
        >
          {SORT_OPTIONS.map(({ value, label }) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
