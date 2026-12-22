import { useState } from "react";
import EventCard from "./components/EventCard.jsx";
import AddEventForm from "./components/AddEventForm.jsx";

const startEvents = [
  { id: 1, title: "Лекция по React", date: "10.12.2026" },
  { id: 2, title: "Практика по компонентам", date: "11.12.2026" },
];

export default function App() {
  const [events, setEvents] = useState(startEvents);

  function addEvent(event) {
    setEvents((prev) => [...prev, { ...event, id: Date.now() }]);
  }

  function removeEvent(id) {
    setEvents((prev) => prev.filter((e) => e.id !== id));
  }

  return (
    <main className="container">
      <h1>Доска событий</h1>
      <p>Простой проект на React с компонентами и props.</p>
      <AddEventForm onAdd={addEvent} />
      {events.map((event) => (
        <EventCard key={event.id} event={event} onRemove={removeEvent} />
      ))}
    </main>
  );
}
