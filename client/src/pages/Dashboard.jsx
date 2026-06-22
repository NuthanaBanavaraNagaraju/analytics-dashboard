import { useEffect, useState } from "react";
import API from "../services/api";
import AnalyticsForm from "../components/AnalyticsForm";
import AnalyticsTable from "../components/AnalyticsTable";
import AnalyticsChart from "../components/AnalyticsChart";
import PieAnalyticsChart from "../components/PieAnalyticsChart";
import Navbar from "../components/Navbar";
import ExportCSV from "../components/ExportCSV";

function Dashboard() {
  const [analytics, setAnalytics] = useState([]);
  const [search, setSearch] = useState("");

  const fetchAnalytics = async () => {
    try {
      const res = await API.get("/analytics");
      setAnalytics(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const totalRecords = analytics.length;

  const totalValue = analytics.reduce(
    (sum, item) => sum + item.value,
    0
  );

  const trafficTotal = analytics
    .filter(
      (item) =>
        item.category &&
        item.category.toLowerCase() === "traffic"
    )
    .reduce((sum, item) => sum + item.value, 0);

  const salesTotal = analytics
    .filter(
      (item) =>
        item.category &&
        item.category.toLowerCase() === "sales"
    )
    .reduce((sum, item) => sum + item.value, 0);

  const marketingTotal = analytics
    .filter(
      (item) =>
        item.category &&
        item.category.toLowerCase() === "marketing"
    )
    .reduce((sum, item) => sum + item.value, 0);

  const financeTotal = analytics
    .filter(
      (item) =>
        item.category &&
        item.category.toLowerCase() === "finance"
    )
    .reduce((sum, item) => sum + item.value, 0);

  const filteredAnalytics = analytics.filter(
    (item) =>
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container mt-4">
      <Navbar />

      <h1 className="mb-4">Analytics Dashboard</h1>

      {/* Statistics Cards */}
      <div className="row mb-4">
        <div className="col-md-6">
          <div className="card text-center shadow">
            <div className="card-body">
              <h5 className="card-title">Total Records</h5>
              <h2>{totalRecords}</h2>
            </div>
          </div>
        </div>

        <div className="col-md-6">
          <div className="card text-center shadow">
            <div className="card-body">
              <h5 className="card-title">Total Value</h5>
              <h2>{totalValue}</h2>
            </div>
          </div>
        </div>
      </div>

      {/* Category Summary Cards */}
      <div className="row mb-4">
        <div className="col-md-3">
          <div className="card text-center border-primary shadow-sm">
            <div className="card-body">
              <h6>Traffic</h6>
              <h3>{trafficTotal}</h3>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card text-center border-success shadow-sm">
            <div className="card-body">
              <h6>Sales</h6>
              <h3>{salesTotal}</h3>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card text-center border-warning shadow-sm">
            <div className="card-body">
              <h6>Marketing</h6>
              <h3>{marketingTotal}</h3>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card text-center border-danger shadow-sm">
            <div className="card-body">
              <h6>Finance</h6>
              <h3>{financeTotal}</h3>
            </div>
          </div>
        </div>
      </div>

      {/* Bar Chart */}
      <div className="card mb-4 shadow">
        <div className="card-body">
          <AnalyticsChart analytics={analytics} />
        </div>
      </div>

      {/* Pie Chart */}
      <div className="card mb-4 shadow">
        <div className="card-body">
          <PieAnalyticsChart analytics={analytics} />
        </div>
      </div>

      {/* Analytics Form */}
      <div className="card mb-4 shadow">
        <div className="card-body">
          <h4>Add Analytics Record</h4>
          <AnalyticsForm fetchAnalytics={fetchAnalytics} />
        </div>
      </div>

      {/* Analytics Table */}
      <div className="card shadow">
        <div className="card-body">
          <h4>Analytics Records</h4>

          <div className="mb-3">
            <input
              type="text"
              className="form-control"
              placeholder="Search by title or category..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <ExportCSV analytics={analytics} />

          <AnalyticsTable
            analytics={filteredAnalytics}
            fetchAnalytics={fetchAnalytics}
          />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;