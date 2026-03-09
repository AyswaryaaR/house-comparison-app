import { useState } from "react";
import { v4 as uuidv4 } from "uuid";
const initialData = { name: "", role: "", salary: "", id: "" };
const EmpManagement = () => {
  const [employee, setEmployee] = useState(initialData);
  const [employeeData, setEmployeeData] = useState([]);
  const handleOnChange = (e) => {
    const { name, value } = e.target;
    setEmployee({ ...employee, [name]: value, id: uuidv4() });
  };
  const handleOnSubmit = (e) => {
    e.preventDefault();
    if (!employee.name || !employee.role || !employee.salary) {
      return alert("Please fill all the fields!");
    }
    setEmployeeData([...employeeData, employee]);
    setEmployee(initialData);
  };
  const handleDelete = (id) => {
    console.log(id);
    setEmployeeData(employeeData.filter((emp) => emp.id !== id));
  };
  return (
    <>
      <div style={{ width: "700px" }}>
        <form onSubmit={handleOnSubmit}>
          <input
            type="text"
            name="name"
            value={employee.name}
            placeholder="Employee Name"
            onChange={handleOnChange}
            style={{ marginRight: "4px" }}
          />
          <input
            type="text"
            name="role"
            value={employee.role}
            onChange={handleOnChange}
            placeholder="Role/Designation"
            style={{ marginRight: "4px" }}
          />
          <input
            type="text"
            name="salary"
            value={employee.salary}
            placeholder="Salary"
            onChange={handleOnChange}
            style={{ marginRight: "4px" }}
          />
          <button type="submit">Add</button>
        </form>
        {employeeData &&
          employeeData.map((emp) => (
            <ul>
              <li key={emp.id} style={{ textAlign: "left" }}>
                Name: {emp.name} <br />
                Role: {emp.role} <br />
                Salary: {emp.salary}
                <button onClick={() => handleDelete(emp.id)}>Delete</button>
              </li>
            </ul>
          ))}
      </div>
    </>
  );
};
export default EmpManagement;
