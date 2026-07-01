import React from 'react';
import '../pages/KycReviews.css';
import RiskBadge from './RiskBadge';
import StatusBadge from './StatusBadge';
import CountdownBadge from './CountdownBadge';

function ReviewsTable({ reviews }) {
  return (
    <div className="kyc-table-wrapper">
      <table className="kyc-table">
        <thead>
          <tr>
            <th>Customer</th>
            <th>Risk Tier</th>
            <th>Review Type</th>
            <th>Due</th>
            <th>Countdown</th>
            <th>Status</th>
            <th>Owner</th>
          </tr>
        </thead>
        <tbody>
          {reviews.map((review) => (
            <tr key={`${review.customer}-${review.due}`}>
              <td className="kyc-table__customer">
                <strong>{review.customer}</strong>
                <span>{review.customerId}</span>
              </td>
              <td><RiskBadge risk={review.risk} /></td>
              <td>{review.reviewType}</td>
              <td>{review.due}</td>
              <td><CountdownBadge countdown={review.countdown} /></td>
              <td><StatusBadge status={review.status} /></td>
              <td>{review.owner}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ReviewsTable;
