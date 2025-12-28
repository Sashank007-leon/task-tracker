import { useState } from "react";

const TaskForm = ({ onAdd }) => {
  const [title, setTitle] = useState("");
  const [dueDate, setDueDate] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title || !dueDate) return;

    onAdd({
      title,
      dueDate,
      status: "pending",
    });

    setTitle("");
    setDueDate("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-slate-800 border border-slate-700 p-5 rounded-xl mb-6 flex flex-col gap-4"
    >
      <h2 className="text-lg font-semibold text-teal-400">Add New Task</h2>

      <input
        type="text"
        placeholder="Task title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="bg-slate-900 border border-slate-700 text-slate-100 rounded px-3 py-2 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-teal-500"
      />

      <input
        type="date"
        value={dueDate}
        onChange={(e) => setDueDate(e.target.value)}
        className="bg-slate-900 border border-slate-700 text-slate-100 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500"
      />

      <button
        type="submit"
        className="bg-teal-500 text-slate-900 py-2 rounded font-medium hover:bg-teal-400 transition"
      >
        Add Task
      </button>
    </form>
  );
};

export default TaskForm;
