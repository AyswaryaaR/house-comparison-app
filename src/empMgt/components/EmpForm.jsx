import { useState, useEffect } from "react";
import { v4 as uuidv4 } from "uuid";
const initialData = { name: "", role: "", salary: "", id: "" };
const EmpForm = ({
  addEmployee,
  editingEmployee,
  setEditingEmployee,
  updateEmployee,
  searchQuery,
  setSearchQuery,
  noResults,
}) => {
  const [employee, setEmployee] = useState(initialData);
  useEffect(() => {
    if (editingEmployee) {
      // eslint-disable-next-line react-hooks/exhaustive-deps
      setEmployee(editingEmployee);
    } else {
      setEmployee(initialData);
    }
  }, [editingEmployee]);
  const handleOnChange = (e) => {
    const { name, value } = e.target;
    setEmployee({ ...employee, [name]: value });
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!employee.name || !employee.role || !employee.salary) {
      return alert("Fill all the fields");
    }
    if (editingEmployee) {
      updateEmployee(employee);
      setEditingEmployee(null);
    } else {
      addEmployee({ ...employee, id: uuidv4() });
    }
    setEmployee(initialData);
  };
  return (
    <>
      <form onSubmit={handleSubmit}>
        <div>
          <input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search employee name"
          />
        </div>
        <input
          name="name"
          value={employee.name}
          type="text"
          onChange={handleOnChange}
          placeholder="Enter Employee Name"
        />
        <input
          name="role"
          value={employee.role}
          type="text"
          onChange={handleOnChange}
          placeholder="Enter designation"
        />
        <input
          name="salary"
          value={employee.salary}
          type="text"
          onChange={handleOnChange}
          placeholder="Enter Salary"
        />
        <button type="submit">
          {editingEmployee ? "Update Employee" : "Add Employee"}
        </button>
        {editingEmployee && (
          <button type="button" onClick={() => setEditingEmployee(null)}>
            Cancel Edit
          </button>
        )}
        <div>{noResults && "No results found"}</div>
      </form>
    </>
  );
};
export default EmpForm;
