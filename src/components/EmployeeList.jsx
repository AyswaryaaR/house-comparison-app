import EmployeeCard from "./EmployeeCard";

const EmployeeList = ({
  employees,
  deleteEmployees,
  setEditingEmployee,
  searchQuery,
}) => {
  const noResults = employees.length == 0 && searchQuery.trim() !== "";
  console.log(noResults);
  return (
    <>
      {noResults ? (
        <p>No employees found</p>
      ) : (
        employees.map((emp) => (
          <EmployeeCard
            key={emp.id}
            emp={emp}
            deleteEmployee={deleteEmployees}
            setEditingEmployee={setEditingEmployee}
          />
        ))
      )}
    </>
  );
};
export default EmployeeList;
