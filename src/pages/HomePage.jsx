import EmployeeManagement from "./EmployeeManagementPage";

const HomePage = () => {
  return (
    <>
      <h1>Welcome to Employee Management</h1>
      Click below to open employee management page
      <button onClick={() => EmployeeManagement()}>Employees</button>
    </>
  );
};
export default HomePage;
