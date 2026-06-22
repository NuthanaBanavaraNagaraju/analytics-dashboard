import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Pie } from "react-chartjs-2";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend
);

function PieAnalyticsChart({ analytics }) {
  const data = {
    labels: analytics.map(
      (item) => item.category
    ),

    datasets: [
      {
        label: "Category Distribution",
        data: analytics.map(
          (item) => item.value
        ),
      },
    ],
  };

  return (
    <div>
      <h4 className="text-center mb-3">
        Analytics Distribution
      </h4>

      <Pie data={data} />
    </div>
  );
}

export default PieAnalyticsChart;