import { getTodoStats } from "../../utils/todoFilters";

function StatCard({ label, value, tone = "default" }) {
  return (
    <div className={`stat-card stat-card--${tone}`}>
      <span className="stat-card__value">{value}</span>
      <span className="stat-card__label">{label}</span>
    </div>
  );
}

export default function DashboardStats({ todos }) {
  const stats = getTodoStats(todos);

  return (
    <section className="stats" aria-label="Task statistics">
      <StatCard label="Total" value={stats.total} />
      <StatCard label="Active" value={stats.active} tone="accent" />
      <StatCard label="Completed" value={stats.completed} tone="success" />
      <StatCard label="Due today" value={stats.dueToday} tone="warning" />
      <StatCard label="Overdue" value={stats.overdue} tone="danger" />
    </section>
  );
}
