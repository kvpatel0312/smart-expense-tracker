import { useAuth } from "../context/AuthContext";

export default function Profile() {
  const { user } = useAuth();

  return (
    <div className="card">
      <h1>User Profile</h1>
      <p>This page shows the currently logged-in user details.</p>

      <table className="table">
        <tbody>
          <tr>
            <th>User ID</th>
            <td>{user?.userId}</td>
          </tr>
          <tr>
            <th>Full Name</th>
            <td>{user?.fullName}</td>
          </tr>
          <tr>
            <th>Email</th>
            <td>{user?.email}</td>
          </tr>
          <tr>
            <th>Role</th>
            <td>{user?.role}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}