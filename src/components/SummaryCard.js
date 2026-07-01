import React from 'react';
import '../pages/AlertQueue.css';

function SummaryCard({ value, label, tone = 'default' }) {
  return (
    <article className={`summary-card summary-card--${tone}`}>
      <div className="summary-card__value">{value}</div>
      <div className="summary-card__label">{label}</div>
    </article>
  );
}

export default SummaryCard;
