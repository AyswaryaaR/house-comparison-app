import "../styles/TaskList.css";
const TaskList = ({ tasks, handleDelete, onEdit, onToggle }) => {
  return (
    <>
      {tasks &&
        tasks.map((task) => (
          <ul key={task.id}>
            <li className="task-item">
              <div className="task-left">
                <input
                  type="checkbox"
                  checked={task.completed}
                  onClick={() => onToggle(task.id)}
                />
                <span
                  style={{
                    textDecoration: task.completed ? "line-through" : "none",
                  }}
                >
                  {task.title}
                </span>
              </div>
              <button onClick={() => { onEdit(task)}}>
                Edit
              </button>
              <button onClick={() => handleDelete(task.id)}>Delete</button>
            </li>
          </ul>
        ))}
    </>
  );
};
export default TaskList;
