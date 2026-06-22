import { useState } from "react";
import API from "../services/api";

function AnalyticsForm({ fetchAnalytics }) {
  const [formData, setFormData] = useState({
    title: "",
    category: "",
    value: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/analytics", {
        ...formData,
        value: Number(formData.value)
      });

      setFormData({
        title: "",
        category: "",
        value: ""
      });

      fetchAnalytics();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="row g-3">
      <div className="col-md-4">
        <input
          className="form-control"
          name="title"
          placeholder="Title"
          value={formData.title}
          onChange={handleChange}
        />
      </div>

      <div className="col-md-4">
        <input
          className="form-control"
          name="category"
          placeholder="Category"
          value={formData.category}
          onChange={handleChange}
        />
      </div>

      <div className="col-md-2">
        <input
          className="form-control"
          name="value"
          type="number"
          placeholder="Value"
          value={formData.value}
          onChange={handleChange}
        />
      </div>

      <div className="col-md-2">
        <button
          className="btn btn-primary w-100"
          type="submit"
        >
          Add Analytics
        </button>
      </div>
    </form>
  );
}

export default AnalyticsForm;