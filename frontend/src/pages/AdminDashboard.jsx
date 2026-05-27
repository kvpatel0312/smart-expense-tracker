import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function AdminDashboard() {
  const { user } = useAuth();

  return (
    <div className="card">
      <h1>Admin Dashboard</h1>
      <p>
        Welcome, {user?.fullName}. Use this dashboard to manage system users,
        categories, and activity logs.
      </p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px" }}>
        <div className="card">
          <h3>Manage Users</h3>
          <p>View users and update their role or account status.</p>
          <Link to="/admin/users">
            <button className="primary-btn">Open Users</button>
          </Link>
        </div>

        <div className="card">
          <h3>Manage Categories</h3>
          <p>Create, edit, and delete expense categories.</p>
          <Link to="/admin/categories">
            <button className="primary-btn">Open Categories</button>
          </Link>
        </div>

        <div className="card">
          <h3>Activity Logs</h3>
          <p>Monitor login, registration, and CRUD actions.</p>
          <Link to="/admin/activities">
            <button className="primary-btn">Open Logs</button>
          </Link>
        </div>
      </div>
    </div>
  );
}