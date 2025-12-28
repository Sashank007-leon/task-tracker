import { useEffect, useState } from "react";

const SearchBar = ({ onSearch }) => {
  const [value, setValue] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      onSearch(value);
    }, 300);

    return () => clearTimeout(timer);
  }, [value, onSearch]);

  return (
    <input
      type="text"
      placeholder="Search tasks..."
      value={value}
      onChange={(e) => setValue(e.target.value)}
      className="w-full mb-4 px-4 py-2 rounded-lg bg-slate-800 border border-slate-700 text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500"
    />
  );
};

export default SearchBar;
