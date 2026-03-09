const EmployeeCard = ({ emp, deleteEmployee, setEditingEmployee }) => {
  return (
    <>
      <div className="employee-Card">
        <h3>{emp.name}</h3>
        <p>Role: {emp.role}</p>
        <p>Salary: {emp.salary}</p>
        <button onClick={() => setEditingEmployee(emp)}>Edit</button>
        <button className="delete" onClick={() => deleteEmployee(emp.id)}>
          Delete
        </button>
      </div>
    </>
  );
};
export default EmployeeCard;
