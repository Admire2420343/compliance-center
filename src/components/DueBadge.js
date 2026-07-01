import React from 'react';
import '../pages/CasesSar.css';

function DueBadge({ due }) {
  const normalized = due.toLowerCase();
  const tone = normalized.includes('late') ? 'late' : normalized === '0d' ? 'today' : 'upcoming';

  return <span className={`due-badge due-badge--${tone}`}>{due}</span>;
}

export default DueBadge;
