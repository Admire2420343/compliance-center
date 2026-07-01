import React from 'react';
import '../pages/CasesSar.css';
import '../pages/KycReviews.css';

function RiskBadge({ risk }) {
  const tone = risk.toLowerCase();
  return <span className={`risk-badge risk-badge--${tone}`}>{risk}</span>;
}

export default RiskBadge;
