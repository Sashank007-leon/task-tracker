import { useState, useEffect } from "react";
import { getTasks, addTask, updateTask, deleteTask } from "../utils/mockApi";

export const useTasks = () => {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    setTasks(getTasks());
  }, []);

  const add = (task) => {
    const newTask = addTask(task);
    setTasks((prev) => [...prev, newTask]);
  };

  const update = (id, updates) => {
    const updatedTask = updateTask(id, updates);
    setTasks((prev) => prev.map((t) => (t.id === id ? updatedTask : t)));
  };

  const remove = (id) => {
    deleteTask(id);
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  return { tasks, add, update, remove, setTasks };
};
