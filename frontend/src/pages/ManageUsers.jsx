/* eslint-disable react-hooks/set-state-in-effect */

import { useEffect, useState } from "react";
import API from "../api/axios";

export default function ManageUsers() {
  const [users, setUsers] = useState([]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const fetchUsers = async () => {
    try {
      const response = await API.get("/users");
      setUsers(response.data);
    } catch (err) {
      setError("Failed to load users.");
      console.error(err);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleUpdateUser = async (id, role, status) => {
    setMessage("");
    setError("");

    try {
      await API.put(`/users/${id}`, {
        role,
        status,
      });

      setMessage("User updated successfully.");
      fetchUsers();
    } catch (err) {
      setError("Failed to update user.");
      console.error(err);
    }
  };

  const handleDeactivateUser = async (id) => {
    const confirmDeactivate = window.confirm(
      "Are you sure you want to deactivate this user?"
    );

    if (!confirmDeactivate) {
      return;
    }

    setMessage("");
    setError("");

    try {
      await API.delete(`/users/${id}`);
      setMessage("User deactivated successfully.");
      fetchUsers();
    } catch (err) {
      setError("Failed to deactivate user.");
      console.error(err);
    }
  };

  return (
    <div className="card">
      <h1>Manage Users</h1>
      <p>Admin can view users and update their role or account status.</p>

      {message && <div className="success">{message}</div>}
      {error && <div className="error">{error}</div>}

      <table className="table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Full Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Status</th>
            <th>Created At</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {users.length === 0 ? (
            <tr>
              <td colSpan="7">No users found.</td>
            </tr>
          ) : (
            users.map((user) => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.fullName}</td>
                <td>{user.email}</td>
                <td>{user.role}</td>
                <td>{user.status}</td>
                <td>{user.createdAt?.slice(0, 10)}</td>
                <td>
                  <div className="actions">
                    {user.role === "USER" ? (
                    <button
                        className="secondary-btn"
                        onClick={() => handleUpdateUser(user.id, "ADMIN", user.status)}
                    >
                        Make Admin
                    </button>
                    ) : (
                    <button
                        className="secondary-btn"
                        onClick={() => handleUpdateUser(user.id, "USER", user.status)}
                    >
                        Make User
                    </button>
                    )}

                    {user.status === "ACTIVE" ? (
                    <button
                        className="danger-btn"
                        onClick={() => handleDeactivateUser(user.id)}
                    >
                        Deactivate
                    </button>
                    ) : (
                    <button
                        className="secondary-btn"
                        onClick={() =>
                        handleUpdateUser(user.id, user.role, "ACTIVE")
                        }
                    >
                        Activate
                    </button>
                    )}
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}