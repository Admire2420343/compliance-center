import React from 'react';
import './StatCard.css';

function StatCard({ number, label, subtitle }) {
  return (
    <div className="stat-card">
      <div className="stat-card__number">{number}</div>
      <div className="stat-card__label">{label}</div>
      {subtitle ? <div className="stat-card__subtitle">{subtitle}</div> : null}
    </div>
  );
}

export default StatCard;