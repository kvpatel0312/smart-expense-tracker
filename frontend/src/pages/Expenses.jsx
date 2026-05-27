/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useState } from "react";
import API from "../api/axios";

export default function Expenses() {
  const [expenses, setExpenses] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    title: "",
    categoryId: "",
    amount: "",
    expenseDate: "",
    description: "",
  });

  const fetchCategories = async () => {
    try {
      const response = await API.get("/categories");
      setCategories(response.data);
    } catch (err) {
      setError("Failed to load categories.");
      console.error(err);
    }
  };

  const fetchExpenses = async () => {
    try {
      const response = await API.get("/expenses");
      setExpenses(response.data);
    } catch (err) {
      setError("Failed to load expenses.");
      console.error(err);
    }
  };

  useEffect(() => {
    fetchCategories();
    fetchExpenses();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const resetForm = () => {
    setFormData({
      title: "",
      categoryId: "",
      amount: "",
      expenseDate: "",
      description: "",
    });
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    const payload = {
      title: formData.title,
      categoryId: Number(formData.categoryId),
      amount: Number(formData.amount),
      expenseDate: formData.expenseDate,
      description: formData.description,
    };

    try {
      if (editingId) {
        await API.put(`/expenses/${editingId}`, payload);
        setMessage("Expense updated successfully.");
      } else {
        await API.post("/expenses", payload);
        setMessage("Expense added successfully.");
      }

      resetForm();
      fetchExpenses();
    } catch (err) {
      setError("Failed to save expense.");
      console.error(err);
    }
  };

  const handleEdit = (expense) => {
    setEditingId(expense.id);

    setFormData({
      title: expense.title,
      categoryId: expense.categoryId,
      amount: expense.amount,
      expenseDate: expense.expenseDate,
      description: expense.description || "",
    });
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this expense?");

    if (!confirmDelete) {
      return;
    }

    try {
      await API.delete(`/expenses/${id}`);
      setMessage("Expense deleted successfully.");
      fetchExpenses();
    } catch (err) {
      setError("Failed to delete expense.");
      console.error(err);
    }
  };

  const handleSearch = async (e) => {
    const value = e.target.value;
    setSearch(value);

    try {
      if (value.trim() === "") {
        fetchExpenses();
      } else {
        const response = await API.get(`/expenses/search?query=${value}`);
        setExpenses(response.data);
      }
    } catch (err) {
      setError("Search failed.");
      console.error(err);
    }
  };

  return (
    <div>
      <div className="card">
        <h1>Expenses</h1>
        <p>Add, search, update, and delete your expense records.</p>

        {message && <div className="success">{message}</div>}
        {error && <div className="error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Expense Title</label>
            <input
              type="text"
              name="title"
              placeholder="Example: Lunch, Train fare, Phone bill"
              value={formData.title}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Category</label>
            <select
              name="categoryId"
              value={formData.categoryId}
              onChange={handleChange}
              required
            >
              <option value="">Select category</option>
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Amount</label>
            <input
              type="number"
              step="0.01"
              name="amount"
              placeholder="Example: 18.50"
              value={formData.amount}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Expense Date</label>
            <input
                type="date"
                name="expenseDate"
                value={formData.expenseDate}
                onChange={handleChange}
                max={new Date().toISOString().split("T")[0]}
                required
            />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              name="description"
              placeholder="Optional details"
              value={formData.description}
              onChange={handleChange}
            />
          </div>

          <button className="primary-btn" type="submit">
            {editingId ? "Update Expense" : "Add Expense"}
          </button>

          {editingId && (
            <button
              type="button"
              className="secondary-btn"
              style={{ marginTop: "10px", width: "100%" }}
              onClick={resetForm}
            >
              Cancel Edit
            </button>
          )}
        </form>
      </div>

      <div className="card">
        <h2>Expense List</h2>

        <input
          className="search-input"
          type="text"
          placeholder="Live search by title, category, or description"
          value={search}
          onChange={handleSearch}
        />

        <table className="table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Category</th>
              <th>Amount</th>
              <th>Date</th>
              <th>Description</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {expenses.length === 0 ? (
              <tr>
                <td colSpan="6">No expenses found.</td>
              </tr>
            ) : (
              expenses.map((expense) => (
                <tr key={expense.id}>
                  <td>{expense.title}</td>
                  <td>{expense.categoryName}</td>
                  <td>${expense.amount}</td>
                  <td>{expense.expenseDate}</td>
                  <td>{expense.description}</td>
                  <td>
                    <div className="actions">
                      <button
                        className="secondary-btn"
                        onClick={() => handleEdit(expense)}
                      >
                        Edit
                      </button>
                      <button
                        className="danger-btn"
                        onClick={() => handleDelete(expense.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}