import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Dashboard from './pages/Dashboard';
import ApplyLeave from './pages/ApplyLeave';
import Employees from './pages/Employees';
import Leaves from './pages/Leaves';

// ✅ store in variable
const router = createBrowserRouter([
  {
    path: "/dashboard",
    element: <Dashboard />,
    children: [
      {
        index: true,
        element: <ApplyLeave />,
      }, {
        path: "employees",
        element: <Employees />,
      },{
        path: "leaves",
        element: <Leaves />,
      },
    ],
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);