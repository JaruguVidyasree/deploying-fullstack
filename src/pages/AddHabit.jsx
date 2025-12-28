import { useState } from "react";

export default function AddHabit() {
  const [title, setTitle] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Habit added: ${title}`);
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add Habit</h2>
      <input
        placeholder="Habit name"
        onChange={(e) => setTitle(e.target.value)}
        required
      />
      <button>Add</button>
    </form>
  );
}
