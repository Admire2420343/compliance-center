import React from 'react';
import './FindingsTable.css';
import findings from '../data/findings';

const severityClass = (severity) => {
  switch (severity) {
    case 'Critical':
      return 'severity-badge--critical';
    case 'High':
      return 'severity-badge--high';
    case 'Medium':
      return 'severity-badge--medium';
    default:
      return 'severity-badge--low';
  }
};

const statusClass = (status) => {
  switch (status) {
    case 'Closed':
      return 'status-badge--closed';
    case 'In Progress':
      return 'status-badge--progress';
    case 'Monitoring':
      return 'status-badge--monitoring';
    default:
      return 'status-badge--open';
  }
};

function FindingsTable() {
  return (
    <div className="findings-table-wrap">
      <table className="findings-table">
        <thead>
          <tr>
            <th>Finding</th>
            <th>Issue</th>
            <th>Severity</th>
            <th>Status</th>
            <th>Owner</th>
            <th>Due</th>
            <th>Remediation</th>
          </tr>
        </thead>

        <tbody>
          {findings.map((item) => (
            <tr key={item.id}>
              <td>
                <div className="findings-table__finding">
                  <strong>{item.id}</strong>
                </div>
              </td>
              <td>{item.issue}</td>
              <td>
                <span className={`severity-badge ${severityClass(item.severity)}`}>
                  {item.severity}
                </span>
              </td>
              <td>
                <span className={`status-badge ${statusClass(item.status)}`}>
                  {item.status}
                </span>
              </td>
              <td>{item.owner}</td>
              <td>{item.due}</td>
              <td>
                <div className="remediation-cell">
                  <div className="remediation-bar">
                    <div className="remediation-bar__fill" style={{ width: `${item.progress}%` }} />
                  </div>
                  <span>{item.progress}%</span>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default FindingsTable;