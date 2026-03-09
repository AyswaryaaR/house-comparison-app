import "./App.css";
import {
  BrowserRouter,
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import EmployeeManagement from "./pages/EmployeeManagementPage";
import HomePage from "./pages/HomePage";
import GitHubSearch from "./gitHubSearch/pages/GitHubSearchPage";
import EmpManagement from "./empMgt/components/EmpManagement";
import TaskManagement from "./taskManagementApp/pages/TaskManagement";
import ExpenseManagement from "./expenseTracker/components/ExpenseManagement";
import HouseComparison from "./houseComparison/components/HouseComparison";
function App() {
  const router = createBrowserRouter([
    { path: "/", element: <HomePage /> },
    {
      path: "/employeemgt",
      element: <EmployeeManagement />,
    },
    {
      path: "/git",
      element: <GitHubSearch />,
    },
    {
      path: "/emp",
      element: <EmpManagement />,
    },
    {
      path: "/todo",
      element: <TaskManagement />,
    },
    {
      path: "/expense",
      element: <ExpenseManagement />,
    },
    {
      path: "/house",
      element: <HouseComparison />,
    },
  ]);
  return <RouterProvider router={router} />;
}

export default App;
