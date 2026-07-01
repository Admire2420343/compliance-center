import React from 'react';
import '../pages/AlertQueue.css';
import ScoreBar from './ScoreBar';
import StatusBadge from './StatusBadge';

function AlertTable({ alerts }) {
  return (
    <div className="alert-table-wrapper">
      <table className="alert-table">
        <thead>
          <tr>
            <th>Alert</th>
            <th>Customer</th>
            <th>Typology</th>
            <th>Score</th>
            <th>Exposure</th>
            <th>Triggered</th>
            <th>Analyst</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {alerts.map((alert) => (
            <tr key={alert.id}>
              <td>
                <div className="alert-table__alert">
                  <strong>{alert.id}</strong>
                  <span>{alert.customerId}</span>
                </div>
              </td>
              <td>
                <div className="alert-table__customer">
                  <strong>{alert.customer}</strong>
                  <span>{alert.customerId}</span>
                </div>
              </td>
              <td>{alert.typology}</td>
              <td>
                <div className="alert-table__score-cell">
                  <span>{alert.score}</span>
                  <ScoreBar score={alert.score} />
                </div>
              </td>
              <td>{alert.exposure}</td>
              <td>
                <div className="alert-table__triggered">
                  <strong>{alert.triggered}</strong>
                  <span>{alert.ago}</span>
                </div>
              </td>
              <td>{alert.analyst}</td>
              <td>
                <StatusBadge status={alert.status} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AlertTable;
