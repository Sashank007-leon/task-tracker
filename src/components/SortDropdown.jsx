const SortDropdown = ({ sortOption, onChange }) => {
  return (
    <select
      value={sortOption}
      onChange={(e) => onChange(e.target.value)}
      className="mb-4 px-3 py-2 rounded-lg bg-slate-800 border border-slate-700
                 text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-500"
    >
      <option value="title">Sort by Title (A-Z)</option>
      <option value="date">Sort by Due Date</option>
    </select>
  );
};

export default SortDropdown;
