export const CATEGORIES = [
  { value: "daily", label: "Daily" },
  { value: "programming", label: "Programming" },
  { value: "university", label: "University" },
  { value: "other", label: "Other" },
];

export const PRIORITIES = [
  { value: "low", label: "Low" },
  { value: "medium", label: "Medium" },
  { value: "high", label: "High" },
];

export const STATUS_FILTERS = [
  { value: "all", label: "All" },
  { value: "active", label: "Active" },
  { value: "completed", label: "Completed" },
];

export const SORT_OPTIONS = [
  { value: "newest", label: "Newest first" },
  { value: "oldest", label: "Oldest first" },
  { value: "dueDate", label: "Due date" },
  { value: "priority", label: "Priority" },
  { value: "alphabetical", label: "A → Z" },
];

export const PRIORITY_ORDER = { high: 0, medium: 1, low: 2 };

export const CATEGORY_LABELS = Object.fromEntries(
  CATEGORIES.map(({ value, label }) => [value, label])
);

export const PRIORITY_LABELS = Object.fromEntries(
  PRIORITIES.map(({ value, label }) => [value, label])
);
