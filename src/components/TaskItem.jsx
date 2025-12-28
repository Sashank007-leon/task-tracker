const TaskItem = ({ task, onDelete, onToggle, onEdit }) => {
  return (
    <div className="bg-slate-800 border border-slate-700 rounded-lg p-4 flex justify-between items-center">
      <div>
        <h3
          className={`font-medium ${
            task.status === "done"
              ? "line-through text-slate-400"
              : "text-slate-100"
          }`}
        >
          {task.title}
        </h3>
        <p className="text-sm text-slate-400">Due: {task.dueDate}</p>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={() => onToggle(task)}
          className={`px-3 py-1 rounded text-xs font-medium transition ${
            task.status === "pending"
              ? "bg-teal-500 text-slate-900 hover:bg-teal-400"
              : "bg-slate-600 text-slate-200 hover:bg-slate-500"
          }`}
        >
          {task.status === "pending" ? "Mark Done✅" : "Undo"}
        </button>

        <button
          onClick={() => onEdit(task)}
          className="text-yellow-400 hover:text-yellow-300 text-sm"
        >
          Edit✏️
        </button>

        <button
          onClick={() => onDelete(task.id)}
          className="text-red-400 hover:text-red-300 text-sm"
        >
          Delete❌
        </button>
      </div>
    </div>
  );
};

export default TaskItem;
