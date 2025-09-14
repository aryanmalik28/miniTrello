import '../styles/ActivitySidebar.css';

export default function ActivitySidebar({ events }) {
  const formatEvent = (event) => {
    switch (event.type) {
      case 'CARD_MOVED':
        return `${event.actorName} moved "${event.title}"`;
      case 'COMMENT_ADDED':
        return `${event.actorName} commented: "${event.text}"`;
      default:
        return event.action;
    }
  };

  return (
    <div className="activity-list">
      {events.slice(-10).map((event, i) => (
        <div key={i} className="activity-item">
          {formatEvent(event)}
        </div>
      ))}
    </div>
  );
}
