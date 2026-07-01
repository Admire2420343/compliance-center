import React from 'react';
import '../pages/KycReviews.css';

function CountdownBadge({ countdown }) {
  const normalized = countdown.toLowerCase().includes('late') ? 'late' : countdown.toLowerCase() === 'today' ? 'today' : 'upcoming';
  return <span className={`countdown-badge countdown-badge--${normalized}`}>{countdown}</span>;
}

export default CountdownBadge;
