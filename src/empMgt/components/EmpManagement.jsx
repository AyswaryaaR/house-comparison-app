import { useState } from "react";
import EmpForm from "./EmpForm";
import EmpList from "./EmpList";

const EmpManagement = () => {
  const [employeeData, setEmployeeData] = useState([]);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const addEmployee = (emp) => {
    setEmployeeData([...employeeData, emp]);
  };
  const updateEmployee = (updatedEmployee) => {
    setEmployeeData((prev) =>
      prev.map((emp) =>
        emp.id === updatedEmployee.id ? updatedEmployee : emp,
      ),
    );
  };
  const filteredEmployees = employeeData.filter(
    (emp) =>
      emp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      emp.role.toLowerCase().includes(searchQuery.toLowerCase()),
  );
  const noResults = filteredEmployees.length === 0 && searchQuery.trim() !== "";
  const deleteEmployee = (id) => {
    setEmployeeData(employeeData.filter((emp) => emp.id !== id));
  };
  return (
    <>
      <EmpForm
        addEmployee={addEmployee}
        editingEmployee={editingEmployee}
        setEditingEmployee={setEditingEmployee}
        updateEmployee={updateEmployee}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        noResults={noResults}
      />
      <EmpList
        employees={filteredEmployees}
        noResults={noResults}
        deleteEmployee={deleteEmployee}
        setEditingEmployee={setEditingEmployee}
      />
    </>
  );
};
export default EmpManagement;
