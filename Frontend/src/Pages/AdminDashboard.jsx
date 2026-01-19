import React from "react";
import Navbar from "../Components/Navbar";
import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
} from "chart.js";
import { Pie, Bar, Line, Doughnut } from "react-chartjs-2";

ChartJS.register(
  Title,
  Tooltip,
  Legend,
  ArcElement,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement
);

const AdminDashboard = () => {
  // Sample Data
  const pieData = {
    labels: ["Open", "In Progress", "Closed"],
    datasets: [
      {
        label: "Tickets",
        data: [12, 7, 15],
        backgroundColor: ["#ff6384", "#36a2eb", "#4caf50"],
      },
    ],
  };

  const barData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May"],
    datasets: [
      {
        label: "Tickets per Month",
        data: [10, 20, 15, 30, 25],
        backgroundColor: "#36a2eb",
      },
    ],
  };

  const lineData = {
    labels: ["Week 1", "Week 2", "Week 3", "Week 4"],
    datasets: [
      {
        label: "Tickets Resolved",
        data: [5, 10, 7, 15],
        borderColor: "#4caf50",
        backgroundColor: "rgba(76, 175, 80, 0.2)",
        fill: true,
        tension: 0.3,
      },
    ],
  };

  const doughnutData = {
    labels: ["High", "Medium", "Low"],
    datasets: [
      {
        label: "Priority Levels",
        data: [8, 14, 6],
        backgroundColor: ["#e74c3c", "#f39c12", "#3498db"],
      },
    ],
  };

  // Common chart options
  const options = {
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: { color: "white" }, // match dark theme
      },
    },
    scales: {
      x: {
        ticks: { color: "white" },
        grid: { color: "rgba(255,255,255,0.1)" },
      },
      y: {
        ticks: { color: "white" },
        grid: { color: "rgba(255,255,255,0.1)" },
      },
    },
  };

  return (
    <div className="bg-black">
      <Navbar />

      {/* Row 1 */}
      <div
        style={{ marginTop: "50px", marginLeft: "50px" }}
        id="row"
        className="d-flex "
      >
        <div
          style={{ width: "600px", height: "400px", marginLeft: "30px" }}
          className="bg-dark rounded-4 p-3 d-flex flex-column align-items-center"
        >
          <h2 className="text-light">Tickets - Total</h2>
          <div style={{ width: "300px", height: "300px" }}>
            <Pie data={pieData} options={options} />
          </div>
        </div>
        <div
          style={{ width: "600px", height: "400px", marginLeft: "100px" }}
          className="bg-dark rounded-4 p-3 d-flex flex-column align-items-center"
        >
          <h2 className="text-light">Tickets - Status</h2>
          <div style={{ width: "400px", height: "300px" }}>
            <Bar data={barData} options={options} />
          </div>
        </div>
      </div>

      {/* Row 2 */}
      <div
        style={{ marginTop: "20px", marginLeft: "50px" }}
        id="row"
        className="d-flex "
      >
        <div
          style={{ width: "600px", height: "400px", marginLeft: "30px" }}
          className="bg-dark rounded-4 p-3 d-flex flex-column align-items-center"
        >
          <h2 className="text-light">Tickets Resolved (Weekly)</h2>
          <div style={{ width: "400px", height: "300px" }}>
            <Line data={lineData} options={options} />
          </div>
        </div>
        <div
          style={{ width: "600px", height: "400px", marginLeft: "100px" }}
          className="bg-dark rounded-4 p-3 d-flex flex-column align-items-center"
        >
          <h2 className="text-light">Tickets - Priority</h2>
          <div style={{ width: "300px", height: "300px" }}>
            <Doughnut data={doughnutData} options={options} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
