
import { createBrowserRouter } from "react-router";
import RoleSelection from "../components/RoleSelection";
import AdminDashboard from "../components/AdminDashboard";
import TraineeEntry from "../components/TraineeEntry";
import { useState } from "react";
import AdminLogin from "../components/AdminLogin";

function AdminRoute() {
  const [loggedIn, setLoggedIn] = useState(false);
  return loggedIn ? <AdminDashboard /> : <AdminLogin onLogin={() => setLoggedIn(true)} />;
}

const router = createBrowserRouter([
  {
    path: "/",
    element: <RoleSelection />,
  },
  {
    path: "/admin",
    element: <AdminRoute />,
  },
  {
    path: "/trainee",
    element: <TraineeEntry />,
  },
]);

export default router;