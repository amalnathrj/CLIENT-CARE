import React from "react";
import Chart from "./Chart";

const Aside = () => {
  return (
    <aside
      className="p-3 bg-dark text-light"
      style={{ width: "250px", height: "100vh" }}
    >
      {/* Chart at top */}
      <Chart />

      {/* Other aside content (cards, lists, etc.) */}
      <div className="mt-3">
        <div style={{backgroundColor:"#06508d"}} className="card  text-light mb-2 shadow-sm">
          <div className="card-body p-2">Total Tickets: 120</div>
        </div>
        <div className="card bg-warning text-dark mb-2 shadow-sm">
          <div className="card-body p-2">In Progress: 30</div>
        </div>
        <div className="card bg-success text-light mb-2 shadow-sm">
          <div className="card-body p-2">Open: 60</div>
        </div>
        <div className="card bg-secondary text-light shadow-sm">
          <div className="card-body p-2">Closed: 30</div>
        </div>
      </div>
    </aside>
  );
};

export default Aside;
