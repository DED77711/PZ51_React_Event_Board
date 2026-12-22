export default function EventCard({ event, onRemove }) {
  return (
    <div className="card">
      <h3>{event.title}</h3>
      <p>Дата: {event.date}</p>
      <button onClick={() => onRemove(event.id)}>Удалить</button>
    </div>
  );
}
