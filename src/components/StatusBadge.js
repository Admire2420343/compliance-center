import React from 'react';
import '../pages/AlertQueue.css';
import '../pages/CasesSar.css';
import '../pages/KycReviews.css';

function StatusBadge({ status }) {
  const normalized = status.toLowerCase().replace(/\s+/g, '-');
  return <span className={`status-badge status-badge--${normalized}`}>{status}</span>;
}

export default StatusBadge;
