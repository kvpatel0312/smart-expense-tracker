import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Dashboard() {
  const { user } = useAuth();

  return (
    <div className="card">
      <h1>User Dashboard</h1>
      <p>Welcome, {user?.fullName}. Use this dashboard to manage and review your expenses.</p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px" }}>
        <div className="card">
          <h3>Manage Expenses</h3>
          <p>Add, edit, delete, and search your expenses.</p>
          <Link to="/expenses">
            <button className="primary-btn">Go to Expenses</button>
          </Link>
        </div>

        <div className="card">
          <h3>Summary</h3>
          <p>View category-wise and monthly spending summaries.</p>
          <Link to="/summary">
            <button className="primary-btn">View Summary</button>
          </Link>
        </div>

        <div className="card">
          <h3>Profile</h3>
          <p>View your account details and role.</p>
          <Link to="/profile">
            <button className="primary-btn">View Profile</button>
          </Link>
        </div>
      </div>
    </div>
  );
}