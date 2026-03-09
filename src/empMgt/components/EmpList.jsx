const EmpList = ({ employees, deleteEmployee, setEditingEmployee }) => {
  return (
    <>
      {employees &&
        employees.map((emp) => (
          <ul>
            <li key={emp.id}>
              Name: {emp.name} <br />
              Role: {emp.role} <br />
              Salary: {emp.salary} <br />
              <button type="button" onClick={() => setEditingEmployee(emp)}>
                Edit
              </button>
              <button type="button" onClick={() => deleteEmployee(emp.id)}>
                Delete
              </button>
            </li>
          </ul>
        ))}
    </>
  );
};
export default EmpList;
