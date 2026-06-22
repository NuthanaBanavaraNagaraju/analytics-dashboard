import { CSVLink } from "react-csv";

function ExportCSV({ analytics }) {
  return (
    <CSVLink
      data={analytics}
      filename={"analytics-report.csv"}
      className="btn btn-success mb-3"
    >
      Export Analytics CSV
    </CSVLink>
  );
}

export default ExportCSV;