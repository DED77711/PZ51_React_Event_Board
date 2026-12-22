import { useState } from "react";

export default function AddEventForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");

  function submit(e) {
    e.preventDefault();
    if (!title.trim() || !date.trim()) return;
    onAdd({ title, date });
    setTitle("");
    setDate("");
  }

  return (
    <form className="card" onSubmit={submit}>
      <h2>Добавить событие</h2>
      <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Название" />
      <input value={date} onChange={(e) => setDate(e.target.value)} placeholder="Дата" />
      <button type="submit">Добавить</button>
    </form>
  );
}
