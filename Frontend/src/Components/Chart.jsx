import React from "react";
import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

const Chart = () => {
  const data = {
    labels: [],
    datasets: [
      {
        label: "Tickets",
        data: [12, 7, 15], // dynamic values can come later
        backgroundColor: ["#198754", "#ffc107", "#6c757d"], // Bootstrap colors
        borderColor: "#212529", // dark background blend
        borderWidth: 2,
      },
    ],
  };

  const options = {
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          color: "#fff", // white text for dark background
          font: {
            size: 12,
          },
        },
      },
    },
    maintainAspectRatio: false, // makes it responsive in fixed height
  };

  return (
    <div className="card bg-dark text-light shadow-sm border-0">
      <div className="card-body p-2">
        <h6 className="card-title text-center mb-2">Ticket Status</h6>
        <div style={{ height: "200px" }}> {/* fixed height for aside */}
          <Pie data={data} options={options} />
        </div>
      </div>
    </div>
  );
};

export default Chart;
