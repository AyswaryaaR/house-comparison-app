import { useEffect, useState } from "react";
import { v4 } from "uuid";
import TaskList from "../components/TaskList";
import TaskForm from "../components/TaskForm";
import "../styles/taskMgt.css";
const initialData = { id: "", title: "", completed: false };
const TaskManagement = () => {
  const [editTask, setEdit] = useState(null);
  const [task, setTask] = useState(initialData);
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("tasks");
    return savedTasks ? JSON.parse(savedTasks) : [];
  });
  //console.log(editTask);
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);
  const handleChange = (e) => {
    const { name, value } = e.target;
    setTask((prev) => ({ ...prev, [name]: value }));
  };
  const updateTask = (updatedTask) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === updatedTask.id ? updatedTask : t)),
    );
  };
  const addTask = (e) => {
    e.preventDefault();
    if (!task.title.trim()) return;
    if (editTask) {
      updateTask(task);
      setEdit(null);
    } else {
      setTasks((prev) => [...prev, { ...task, id: v4() }]);
    }
    setTask(initialData);
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };
  const handleCancelEdit = () => {
    setEdit(null);
    setTask(initialData);
  };
  const handleToggle = (id) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)),
    );
  };
  return (
    <>
      <div className="container">
        <TaskForm
          task={task}
          addTask={addTask}
          handleChange={handleChange}
          editTask={editTask}
          setTask={setTask}
          onUpdate={updateTask}
          onEdit={setEdit}
          cancelEdit={handleCancelEdit}
        />
        <TaskList
          tasks={tasks}
          handleDelete={deleteTask}
          onEdit={setEdit}
          onToggle={handleToggle}
        />
      </div>
    </>
  );
};
export default TaskManagement;
