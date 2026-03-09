import { useState } from "react";
import { v4 as uuidv4 } from "uuid";
import EmployeeForm from "../components/EmployeeForm";
import EmployeeList from "../components/EmployeeList";
const EmployeeManagement = () => {
  const [employees, setEmployees] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [editingEmployee, setEditingEmployee] = useState(null);
  const addEmployee = (employee) => {
    setEmployees([...employees, { ...employee, id: uuidv4() }]);
  };
  const deleteEmployees = (id) => {
    setEmployees(employees.filter((emp) => emp.id !== id));
  };
  // const filteredEmployees = employees.filter((emp) =>
  //   emp.name.toLowerCase().includes(searchQuery.toLowerCase())
  // );
  const filteredEmployees = employees.filter((emp) =>
    emp.name.toLowerCase().includes(searchQuery?.toLowerCase())
  );
  const updateEmployee = (updatedEmployee) => {
    setEmployees(
      employees.map((emp) =>
        emp.id === updatedEmployee.id ? updatedEmployee : emp
      )
    );
    setEditingEmployee(null);
  };

  return (
    <>
      <div className="container">
        <h1>Employee Management</h1>
        <input
          type="text"
          value={searchQuery}
          placeholder="Search employee..."
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <EmployeeForm
          addEmployee={addEmployee}
          editingEmployee={editingEmployee}
          updateEmployee={updateEmployee}
        />
        <EmployeeList
          employees={filteredEmployees}
          deleteEmployees={deleteEmployees}
          setEditingEmployee={setEditingEmployee}
          searchQuery={searchQuery}
        />
      </div>
    </>
  );
};
export default EmployeeManagement;
