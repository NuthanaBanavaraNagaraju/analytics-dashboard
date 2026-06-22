import API from "../services/api";

function AnalyticsTable({ analytics, fetchAnalytics }) {
  const handleDelete = async (id) => {
    try {
      await API.delete(`/analytics/${id}`);
      fetchAnalytics();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="table-responsive">
      <table className="table table-bordered table-striped table-hover">
        <thead className="table-dark">
          <tr>
            <th>Title</th>
            <th>Category</th>
            <th>Value</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {analytics.length > 0 ? (
            analytics.map((item) => (
              <tr key={item._id}>
                <td>{item.title}</td>
                <td>{item.category}</td>
                <td>{item.value}</td>
                <td>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => handleDelete(item._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4" className="text-center">
                No analytics records found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default AnalyticsTable;