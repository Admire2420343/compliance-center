import React from 'react';
import '../pages/AlertQueue.css';

function ScoreBar({ score }) {
  const tone = score >= 80 ? 'high' : score >= 60 ? 'medium' : 'low';

  return (
    <div className="score-bar" aria-label={`Alert score ${score}`}>
      <span className={`score-bar__fill score-bar__fill--${tone}`} style={{ width: `${score}%` }} />
    </div>
  );
}

export default ScoreBar;
