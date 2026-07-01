import React from 'react';
import './ProgressBar.css';

function ProgressBar({ percentage }) {
  const safePercentage = Math.max(0, Math.min(100, Number(percentage) || 0));

  let colorClass = 'progress-bar__fill--red';
  if (safePercentage >= 80) {
    colorClass = 'progress-bar__fill--green';
  } else if (safePercentage >= 40) {
    colorClass = 'progress-bar__fill--amber';
  }

  return (
    <div className="progress-bar" aria-label={`Progress ${safePercentage}%`}>
      <div className="progress-bar__track">
        <div className={`progress-bar__fill ${colorClass}`} style={{ width: `${safePercentage}%` }} />
      </div>
      <span className="progress-bar__value">{safePercentage}%</span>
    </div>
  );
}

export default ProgressBar;
