import React from "react";
import "./ControlsAttestations.css";

const summaryCards = [
  { value: 6, label: "OPERATING", color: "green" },
  { value: 2, label: "EXCEPTIONS", color: "orange" },
  { value: 2, label: "OVERDUE TESTS", color: "gold" },
  { value: 1, label: "INEFFECTIVE", color: "red" },
];

const controls = [
  {
    code: "C-01",
    activity: "Customer risk rating applied at onboarding",
    area: "KYC / CDD",
    frequency: "Per onboarding",
    owner: "KYC",
    tested: "02-JUN-2026",
    effectiveness: "Effective",
    status: "Operating",
  },
  {
    code: "C-02",
    activity: "Enhanced due diligence for high-risk & PEP",
    area: "KYC / CDD",
    frequency: "Continuous",
    owner: "KYC",
    tested: "28-MAY-2026",
    effectiveness: "Needs Improvement",
    status: "Exception",
  },
  {
    code: "C-03",
    activity: "Real-time sanctions screening",
    area: "Sanctions",
    frequency: "Per transaction",
    owner: "Sanctions",
    tested: "10-JUN-2026",
    effectiveness: "Effective",
    status: "Operating",
  },
  {
    code: "C-04",
    activity: "Watchlist refresh",
    area: "Sanctions",
    frequency: "Daily",
    owner: "Sanctions",
    tested: "15-JUN-2026",
    effectiveness: "Effective",
    status: "Operating",
  },
  {
    code: "C-05",
    activity: "Transaction monitoring rule tuning",
    area: "Monitoring",
    frequency: "Quarterly",
    owner: "Financial Crime",
    tested: "30-APR-2026",
    effectiveness: "Needs Improvement",
    status: "Overdue Test",
  },
  {
    code: "C-06",
    activity: "Alert disposition within SLA",
    area: "Monitoring",
    frequency: "Continuous",
    owner: "Financial Crime",
    tested: "12-JUN-2026",
    effectiveness: "Effective",
    status: "Operating",
  },
  {
    code: "C-07",
    activity: "SAR filed within statutory window",
    area: "Reporting",
    frequency: "Event-driven",
    owner: "MLRO",
    tested: "09-JUN-2026",
    effectiveness: "Effective",
    status: "Operating",
  },
  {
    code: "C-08",
    activity: "Regulatory returns filed by due date",
    area: "Reporting",
    frequency: "Per return",
    owner: "Reporting",
    tested: "01-JUN-2026",
    effectiveness: "Ineffective",
    status: "Exception",
  },
  {
    code: "C-09",
    activity: "Board MLRO reporting",
    area: "Governance",
    frequency: "Monthly",
    owner: "MLRO",
    tested: "03-JUN-2026",
    effectiveness: "Effective",
    status: "Operating",
  },
  {
    code: "C-10",
    activity: "AML/CFT staff training",
    area: "Training",
    frequency: "Annual",
    owner: "Compliance",
    tested: "20-MAY-2026",
    effectiveness: "Needs Improvement",
    status: "Overdue Test",
  },
];

const areas = [
  ["KYC / CDD", 50],
  ["Sanctions", 100],
  ["Monitoring", 50],
  ["Reporting", 50],
  ["Governance", 100],
  ["Training", 0],
];

function ControlsAttestations() {
  return (
    <div className="controls-page">

      <div className="page-header">

        <div>
          <p className="page-tag">
            GOVERN • CONTROL FRAMEWORK
          </p>

          <h1>Controls & Attestations</h1>

          <p className="page-description">
            The AML/CFT key control library with testing status and
            effectiveness. Exceptions and overdue tests feed residual
            risk on the command center and enterprise-wide risk
            assessment.
          </p>
        </div>

        <button className="record-btn">
          Record Attestation
        </button>

      </div>

      <div className="summary-grid">
        {summaryCards.map(card => (
          <div className={`summary-card ${card.color}`} key={card.label}>
            <h2 className={card.color}>{card.value}</h2>
            <p>{card.label}</p>
          </div>
        ))}
      </div>

      <div className="content-grid">

        <div className="table-card">

          <div className="table-header">
            <h3>CONTROL LIBRARY</h3>
            <span>10 key controls</span>
          </div>

          <table>

            <thead>
              <tr>
                <th>Control</th>
                <th>Control Activity</th>
                <th>Frequency</th>
                <th>Owner</th>
                <th>Last Tested</th>
                <th>Effectiveness</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>

              {controls.map(item => (

                <tr key={item.code}>

                  <td>{item.code}</td>

                  <td>
                    <strong>{item.activity}</strong>
                    <br />
                    <small>{item.area}</small>
                  </td>

                  <td>{item.frequency}</td>

                  <td>{item.owner}</td>

                  <td>{item.tested}</td>

                  <td>
                    <span className={`badge ${item.effectiveness.toLowerCase().replace(/\s/g,"-")}`}>
                      {item.effectiveness}
                    </span>
                  </td>

                   <td>
                      <span
                         className={`status ${item.status
                         .toLowerCase()
                         .replace(/\s/g, "-")}`}
  >
                         {item.status}
                     </span>
                </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

        <div className="side-card">

          <div className="table-header">
            <h3>EFFECTIVENESS BY AREA</h3>
            <span>% effective</span>
          </div>

          {areas.map(([name,value])=>(
            <div className="area-row" key={name}>
              <span>{name}</span>
              <strong>{value}</strong>
            </div>
          ))}

        </div>

      </div>

      <p className="footer-note">
        Control effectiveness is illustrative. A live framework maps each
        control to inherent risks and design/operating-effectiveness test
        results.
      </p>

    </div>
  );
}

export default ControlsAttestations;