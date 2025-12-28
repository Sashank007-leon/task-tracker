const STORAGE_KEY = "tasks";

// Initial sample tasks
const initialTasks = [
  {
    id: 1,
    title: "Task 1",
    description: "Description for Task 1",
    dueDate: "2025-12-25",
    status: "done",
  },
  {
    id: 2,
    title: "Task 2",
    description: "Description for Task 2",
    dueDate: "2025-12-28",
    status: "pending",
  },
  {
    id: 3,
    title: "Task 3",
    description: "Description for Task 3",
    dueDate: "2025-12-15",
    status: "done",
  },
];

// Initialize local storage with sample tasks
const initializeStorage = () => {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored || stored === "[]" || stored === null) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(initialTasks));
  }
};

// Get all tasks
export const getTasks = () => {
  initializeStorage();
  const tasks = localStorage.getItem(STORAGE_KEY);
  return tasks ? JSON.parse(tasks) : [];
};

// Add new task
export const addTask = (task) => {
  const tasks = getTasks();
  const addNewTask = {
    id: Date.now().toString(),
    ...task,
  };
  tasks.push(addNewTask);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  return addNewTask;
};

// Update task
export const updateTask = (id, updates) => {
  const tasks = getTasks();
  const index = tasks.findIndex((task) => task.id === id);
  if (index !== -1) {
    tasks[index] = { ...tasks[index], ...updates };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    return tasks[index];
  }
  return null;
};

// Delete task
export const deleteTask = (id) => {
  const tasks = getTasks();
  const filtered = tasks.filter((task) => task.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
  return true;
};
