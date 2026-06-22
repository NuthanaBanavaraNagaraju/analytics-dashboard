import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

function AnalyticsChart({ analytics }) {
  const data = {
    labels: analytics.map((item) => item.title),

    datasets: [
      {
        label: "Analytics Value",
        data: analytics.map((item) => item.value),
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "top",
      },
      title: {
        display: true,
        text: "Analytics Overview",
      },
    },
  };

  return <Bar data={data} options={options} />;
}

export default AnalyticsChart;