import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

function Analytics({ requests }) {

  const serviceCount = {};

  requests.forEach(req => {
    serviceCount[req.service] = (serviceCount[req.service] || 0) + 1;
  });

  const data = {
    labels: Object.keys(serviceCount),
    datasets: [
      {
        label: "Service Requests",
        data: Object.values(serviceCount),
        backgroundColor: "rgba(54, 162, 235, 0.6)"
      }
    ]
  };

  return (

    <div className="bg-white p-6 rounded shadow">

      <h2 className="text-xl font-bold mb-4">
        Service Requests Analytics
      </h2>

      <Bar data={data} />

    </div>

  );

}

export default Analytics;