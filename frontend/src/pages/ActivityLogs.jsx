/* eslint-disable react-hooks/set-state-in-effect */

import { useEffect, useState } from "react";
import API from "../api/axios";

export default function ActivityLogs() {
  const [activities, setActivities] = useState([]);
  const [error, setError] = useState("");

  const fetchActivities = async () => {
    try {
      const response = await API.get("/activities");
      setActivities(response.data);
    } catch (err) {
      setError("Failed to load activity logs.");
      console.error(err);
    }
  };

  useEffect(() => {
    fetchActivities();
  }, []);

  return (
    <div className="card">
      <h1>Activity Logs</h1>
      <p>
        Admin can monitor login, registration, user management, category actions,
        and expense CRUD activities.
      </p>

      {error && <div className="error">{error}</div>}

      <table className="table">
        <thead>
          <tr>
            <th>ID</th>
            <th>User</th>
            <th>Email</th>
            <th>Action</th>
            <th>Details</th>
            <th>Date/Time</th>
          </tr>
        </thead>

        <tbody>
          {activities.length === 0 ? (
            <tr>
              <td colSpan="6">No activity logs found.</td>
            </tr>
          ) : (
            activities.map((activity) => (
              <tr key={activity.id}>
                <td>{activity.id}</td>
                <td>{activity.userName}</td>
                <td>{activity.userEmail}</td>
                <td>{activity.action}</td>
                <td>{activity.details}</td>
                <td>{activity.createdAt?.replace("T", " ").slice(0, 19)}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}