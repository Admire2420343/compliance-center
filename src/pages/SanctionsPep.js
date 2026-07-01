import React from "react";
import "./SanctionsPep.css";
import {
  FaShieldAlt,
  FaSearch,
  FaBell,
  FaFolder,
  FaUserCheck,
  FaChartLine,
  FaClipboardList,
  FaBalanceScale,
} from "react-icons/fa";

const sanctions = [
  {
    date: "17-JUN 10:21",
    name: "XXXX MR XX",
    type: "Customer",
    watchlist: "OFAC SDN",
    match: 94,
    decision: "Escalated",
    by: "Supervisor",
  },
  {
    date: "17-JUN 09:56",
    name: "XXXX MRS XXX",
    type: "Counterparty",
    watchlist: "UN Consolidated",
    match: 68,
    decision: "Manual Review",
    by: "Analyst",
  },
  {
    date: "16-JUN 14:11",
    name: "XXXX XX PVT LTD",
    type: "Beneficiary",
    watchlist: "EU Consolidated",
    match: 54,
    decision: "Manual Review",
    by: "Analyst",
  },
  {
    date: "16-JUN 11:05",
    name: "XXXX XX",
    type: "Beneficiary",
    watchlist: "OFAC SDN",
    match: 90,
    decision: "Blocked",
    by: "MLRO",
  },
  {
    date: "16-JUN 08:40",
    name: "XXXX HOLDINGS XX",
    type: "Correspondent",
    watchlist: "RBZ Local",
    match: 77,
    decision: "Escalated",
    by: "Supervisor",
  },
  {
    date: "15-JUN 15:22",
    name: "XXXX MR XXX",
    type: "Customer",
    watchlist: "UN Consolidated",
    match: 31,
    decision: "Cleared",
    by: "Auto",
  },
  {
    date: "15-JUN 10:48",
    name: "XXXX TRUST XX",
    type: "Counterparty",
    watchlist: "OFAC SDN",
    match: 22,
    decision: "Cleared",
    by: "Auto",
  },
  {
    date: "14-JUN 13:30",
    name: "XXXX MR XX",
    type: "Vessel",
    watchlist: "EU Consolidated",
    match: 88,
    decision: "Blocked",
    by: "MLRO",
  },
  {
    date: "14-JUN 09:15",
    name: "XXXX MRS XX",
    type: "Customer",
    watchlist: "Interpol Notice",
    match: 61,
    decision: "Manual Review",
    by: "Analyst",
  },
];

const progressColor = (value) => {
  if (value >= 85) return "#b91c1c";
  if (value >= 60) return "#d97706";
  return "#059669";
};

function SanctionsPep() {
  return (
   

        

      <main className="content">

        <header className="topbar">

          <div className="search">

            <FaSearch />

            <input
              placeholder="Search alerts, cases, customers..."
            />

          </div>

          <div className="top-right">

            <div className="posture">
              <span className="dot"></span>
              Elevated
            </div>

            <span>17-JUN-2026</span>

          </div>

        </header>

        <section className="hero">

          <div>

            <small>DETECT • TARGETED FINANCIAL SANCTIONS</small>

            <h1>Sanctions & PEP Screening</h1>

            <p>
              Name screening against OFAC, UN, EU and local watchlists.
              Potential matches require manual review.
            </p>

          </div>

          <button className="screen-btn">
            Run Re-screening
          </button>

        </section>

        <section className="cards">

          <div className="card">
            <h2>2</h2>
            <p>Blocked</p>
          </div>

          <div className="card">
            <h2>3</h2>
            <p>Escalated</p>
          </div>

          <div className="card">
            <h2>4</h2>
            <p>Manual Review</p>
          </div>

          <div className="card">
            <h2>3</h2>
            <p>Cleared</p>
          </div>

        </section>

        <table>

          <thead>

            <tr>
              <th>Screened</th>
              <th>Name</th>
              <th>Watchlist</th>
              <th>Match</th>
              <th>Decision</th>
              <th>By</th>
            </tr>

          </thead>

          <tbody>

            {sanctions.map((item, index) => (

              <tr key={index}>

                <td>{item.date}</td>

                <td>
                  <strong>{item.name}</strong>
                  <br />
                  <small>{item.type}</small>
                </td>

                <td>
                  <span className="watchlist">
                    {item.watchlist}
                  </span>
                </td>

                <td>

                  <div className="match">

                    <span>{item.match}</span>

                    <div className="progress">

                      <div
                        className="fill"
                        style={{
                          width: `${item.match}%`,
                          background: progressColor(item.match),
                        }}
                      ></div>

                    </div>

                  </div>

                </td>

                

                <td>{item.by}</td>

              </tr>

            ))}

          </tbody>

        </table>

      </main>

  
  );
}

export default SanctionsPep;