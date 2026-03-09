import { useEffect } from "react";
import "../styles/todoForm.css";
const TaskForm = ({
  task,
  handleChange,
  editTask,
  setTask,
  addTask,
  cancelEdit,
}) => {
  useEffect(() => {
    if (editTask) setTask(editTask);
  }, [editTask]);

  return (
    <>
      <form className="form" onSubmit={addTask}>
        <input
          type="text"
          name="title"
          value={task.title}
          onChange={handleChange}
          className="input"
          placeholder="Add a task"
        />
        <button className="button" type="submit">
          {editTask ? "Update Task" : "Add Task"}
        </button>
        {editTask && (
          <button className="button" onClick={() => cancelEdit}>
            Cancel Edit
          </button>
        )}
      </form>
    </>
  );
};
export default TaskForm;
