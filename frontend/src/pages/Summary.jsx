/* eslint-disable react-hooks/set-state-in-effect */

import { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import API from "../api/axios";

export default function Summary() {
  const [categorySummary, setCategorySummary] = useState([]);
  const [monthlySummary, setMonthlySummary] = useState([]);
  const [error, setError] = useState("");

  const fetchSummary = async () => {
    try {
      const categoryResponse = await API.get("/expenses/summary/category");
      const monthlyResponse = await API.get("/expenses/summary/monthly");

      setCategorySummary(categoryResponse.data);
      setMonthlySummary(
        monthlyResponse.data.map((item) => ({
          ...item,
          monthLabel: `${item.year}-${String(item.month).padStart(2, "0")}`,
        }))
      );
    } catch (err) {
      setError("Failed to load summary data.");
      console.error(err);
    }
  };

  useEffect(() => {
    fetchSummary();
  }, []);

  const totalSpending = categorySummary.reduce(
    (sum, item) => sum + Number(item.totalAmount),
    0
  );

  return (
    <div>
      <div className="card">
        <h1>Expense Summary</h1>
        <p>Review your spending by category and month.</p>

        {error && <div className="error">{error}</div>}

        <h2>Total Spending: ${totalSpending.toFixed(2)}</h2>
      </div>

      <div className="card">
        <h2>Category-wise Spending</h2>

        {categorySummary.length === 0 ? (
          <p>No category summary available.</p>
        ) : (
          <>
            <table className="table">
              <thead>
                <tr>
                  <th>Category</th>
                  <th>Total Amount</th>
                </tr>
              </thead>
              <tbody>
                {categorySummary.map((item) => (
                  <tr key={item.categoryName}>
                    <td>{item.categoryName}</td>
                    <td>${Number(item.totalAmount).toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div style={{ width: "100%", height: "300px", marginTop: "24px" }}>
              <ResponsiveContainer>
                <BarChart data={categorySummary}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="categoryName" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="totalAmount" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </>
        )}
      </div>

      <div className="card">
        <h2>Monthly Spending Trend</h2>

        {monthlySummary.length === 0 ? (
          <p>No monthly summary available.</p>
        ) : (
          <>
            <table className="table">
              <thead>
                <tr>
                  <th>Month</th>
                  <th>Total Amount</th>
                </tr>
              </thead>
              <tbody>
                {monthlySummary.map((item) => (
                  <tr key={item.monthLabel}>
                    <td>{item.monthLabel}</td>
                    <td>${Number(item.totalAmount).toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div style={{ width: "100%", height: "300px", marginTop: "24px" }}>
              <ResponsiveContainer>
                <BarChart data={monthlySummary}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="monthLabel" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="totalAmount" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </>
        )}
      </div>
    </div>
  );
}