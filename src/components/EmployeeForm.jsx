import { useState, useEffect } from "react";

const EmployeeForm = ({ addEmployee, editingEmployee, updateEmployee }) => {
  const [employee, setEmployee] = useState({
    name: "",
    role: "",
    salary: "",
  });
  useEffect(() => {
    if (editingEmployee) {
      Promise.resolve().then(() => {
        setEmployee(editingEmployee);
      });
    }
  }, [editingEmployee]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!employee.name || !employee.role) return alert("Fill all fields!");

    if (editingEmployee) {
      updateEmployee(employee);
    } else {
      addEmployee(employee);
    }

    setEmployee({ name: "", role: "", salary: "" });
  };
  return (
    <>
      <form onSubmit={handleSubmit} className="form">
        <input
          type="text"
          value={employee.name}
          placeholder="Name"
          onChange={(e) => setEmployee({ ...employee, name: e.target.value })}
        />
        <input
          type="text"
          value={employee.role}
          placeholder="Role"
          onChange={(e) => setEmployee({ ...employee, role: e.target.value })}
        />
        <input
          type="text"
          value={employee.salary}
          placeholder="Salary"
          onChange={(e) => setEmployee({ ...employee, salary: e.target.value })}
        />
        <button type="submit">
          {editingEmployee ? "Update Employee" : "Add Employee"}
        </button>
      </form>
    </>
  );
};
export default EmployeeForm;
