import React from 'react';
import '../pages/CasesSar.css';
import RiskBadge from './RiskBadge';
import StatusBadge from './StatusBadge';
import DueBadge from './DueBadge';

function CasesTable({ cases }) {
  return (
    <div className="cases-table-wrapper">
      <table className="cases-table">
        <thead>
          <tr>
            <th>Case</th>
            <th>Subject</th>
            <th>Alerts</th>
            <th>Risk</th>
            <th>Status</th>
            <th>SAR / STR</th>
            <th>Opened</th>
            <th>Due</th>
            <th>Owner</th>
          </tr>
        </thead>
        <tbody>
          {cases.map((item) => (
            <tr key={item.caseId}>
              <td className="cases-table__case">
                <strong>{item.caseId}</strong>
                <span>{item.caseType}</span>
              </td>
              <td className="cases-table__subject">
                <strong>{item.subject}</strong>
                <span>{item.caseType}</span>
              </td>
              <td>{item.alerts}</td>
              <td><RiskBadge risk={item.risk} /></td>
              <td><StatusBadge status={item.status} /></td>
              <td><span className={`sar-badge sar-badge--${item.sar.toLowerCase().replace(/\s+/g, '-')}`}>{item.sar}</span></td>
              <td>{item.opened}</td>
              <td><DueBadge due={item.due} /></td>
              <td>{item.owner}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default CasesTable;
