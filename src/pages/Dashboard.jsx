import { Link, Outlet } from "react-router-dom";

const Dashboard = () => {
  return (
    <div className="flex h-screen">
      
      {/* Sidebar */}
      <div className="w-64 bg-gray-800 text-white p-5">
        <h2 className="text-xl font-bold mb-5">Dashboard</h2>

        <nav className="flex flex-col gap-3">
          <Link to="/dashboard" className="hover:bg-gray-700 p-2 rounded">
            Apply Leave
          </Link> <Link to="/dashboard/employees" className="hover:bg-gray-700 p-2 rounded">
            Employees
          </Link> <Link to="/dashboard/leaves" className="hover:bg-gray-700 p-2 rounded">
            Leaves
          </Link>

          {/* future pages */}
          {/* <Link to="/dashboard/employees">Employees</Link> */}
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6 bg-gray-100">
        {/* 👇 Child routes will render here */}
        <Outlet />
      </div>
    </div>
  );
};

export default Dashboard;