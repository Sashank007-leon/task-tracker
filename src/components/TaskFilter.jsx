const filters = ["all", "pending", "done"];

const TaskFilter = ({ activeFilter, onChange }) => {
  return (
    <div className="flex gap-3 mb-6">
      {filters.map((filter) => (
        <button
          key={filter}
          onClick={() => onChange(filter)}
          className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition
            ${
              activeFilter === filter
                ? "bg-teal-500 text-slate-900"
                : "bg-slate-800 text-slate-300 hover:bg-slate-700"
            }
          `}
        >
          {filter}
        </button>
      ))}
    </div>
  );
};

export default TaskFilter;
