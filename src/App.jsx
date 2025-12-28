import { useState } from "react";
import TaskForm from "./components/TaskForm";
import TaskFilter from "./components/TaskFilter";
import TaskList from "./components/TaskList";
import SearchBar from "./components/SearchBar";
import SortDropdown from "./components/SortDropdown";
import EditTask from "./components/EditTask";
import { useTasks } from "./hooks/useTasks";

const App = () => {
  const { tasks, add, update, remove } = useTasks();
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [sortOption, setSortOption] = useState("title");
  const [editingTask, setEditingTask] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleEdit = (task) => {
    setEditingTask(task);
    setIsModalOpen(true);
  };

  const handleSaveEdit = (id, updates) => {
    update(id, updates);
    setIsModalOpen(false);
  };

  const handleToggleStatus = (task) => {
    update(task.id, {
      status: task.status === "pending" ? "done" : "pending",
    });
  };

  const filteredTasks = tasks
    .filter((task) => (filter === "all" ? true : task.status === filter))
    .filter((task) => task.title.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      if (sortOption === "title") return a.title.localeCompare(b.title);
      if (sortOption === "date")
        return new Date(a.dueDate) - new Date(b.dueDate);
      return 0;
    });

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 p-6">
      <div className="max-w-xl mx-auto">
        <h1 className="text-2xl font-bold text-teal-400 mb-6">Task Tracker</h1>

        <TaskForm onAdd={add} />

        <SearchBar onSearch={setSearch} />

        <div className="flex justify-between items-center mb-6">
          <TaskFilter activeFilter={filter} onChange={setFilter} />
          <SortDropdown sortOption={sortOption} onChange={setSortOption} />
        </div>

        <TaskList
          tasks={filteredTasks}
          onDelete={remove}
          onToggle={handleToggleStatus}
          onEdit={handleEdit}
        />

        <EditTask
          task={editingTask}
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onSave={handleSaveEdit}
        />
      </div>
    </div>
  );
};

export default App;
