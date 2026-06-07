import { formatRelativeTime } from "../../utils/formatDate";
import { getRecentActivity } from "../../utils/todoFilters";

export default function RecentActivity({ todos }) {
  const activity = getRecentActivity(todos);

  if (activity.length === 0) {
    return (
      <section className="panel" aria-label="Recent activity">
        <h2 className="panel__title">Recent activity</h2>
        <p className="panel__empty">Activity will appear here once you add tasks.</p>
      </section>
    );
  }

  return (
    <section className="panel" aria-label="Recent activity">
      <h2 className="panel__title">Recent activity</h2>
      <ul className="activity-list">
        {activity.map((item) => (
          <li key={item.id} className="activity-item">
            <span
              className={`activity-item__status activity-item__status--${
                item.done ? "done" : "active"
              }`}
            >
              {item.done ? "Completed" : "Updated"}
            </span>
            <span className="activity-item__text">{item.text}</span>
            <time className="activity-item__time" dateTime={new Date(item.updatedAt).toISOString()}>
              {formatRelativeTime(item.updatedAt)}
            </time>
          </li>
        ))}
      </ul>
    </section>
  );
}
