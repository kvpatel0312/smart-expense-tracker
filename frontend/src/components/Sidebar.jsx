import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Sidebar() {
  const navigate = useNavigate();
  const { user, logout, isAdmin } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <aside className="sidebar">
      <h2>Expense Tracker</h2>

      <p style={{ fontSize: "14px", color: "#d1d5db" }}>
        {user?.fullName}
      </p>

      {isAdmin ? (
        <>
          <Link to="/admin/dashboard">Admin Dashboard</Link>
          <Link to="/admin/users">Manage Users</Link>
          <Link to="/admin/categories">Manage Categories</Link>
          <Link to="/admin/activities">Activity Logs</Link>
        </>
      ) : (
        <>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/expenses">Expenses</Link>
          <Link to="/summary">Summary</Link>
          <Link to="/profile">Profile</Link>
        </>
      )}

      <button onClick={handleLogout}>Logout</button>
    </aside>
  );
}