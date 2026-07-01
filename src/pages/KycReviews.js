import React from 'react';
import './KycReviews.css';
import SummaryCard from '../components/SummaryCard';
import ReviewsTable from '../components/ReviewsTable';
import reviews from '../data/kycReviews';

const summaryCards = [
  { value: '3', label: 'OVERDUE' },
  { value: '5', label: 'DUE NOW' },
  { value: '8', label: 'HIGH-RISK CUSTOMERS' },
  { value: '3', label: 'EDD IN SCOPE' },
];

function KycReviews() {
  return (
    <div className="kyc-page">
      <section className="page-header">
        <div className="page-header__content">
          <p className="page-header__breadcrumb">INVESTIGATE • CUSTOMER DUE DILIGENCE</p>
          <h1 className="page-header__title">KYC / CDD Reviews</h1>
          <p className="page-header__description">
            Periodic reviews, enhanced due diligence and PEP re-approvals across the rated customer population. Overdue high-risk reviews carry programme risk and feed the EWRA.
          </p>
        </div>

        <div className="page-header__actions">
          <button className="page-header__button" type="button">
            Assign reviews
          </button>
        </div>
      </section>

      <section className="kyc-page__stats" aria-label="KYC review summary cards">
        {summaryCards.map((card) => (
          <SummaryCard key={card.label} value={card.value} label={card.label} />
        ))}
      </section>

      <section className="kyc-page__panel">
        <ReviewsTable reviews={reviews} />
      </section>

      <p className="kyc-page__footer">
        Select a review to open the risk-factor breakdown and disposition the customer due-diligence decision.
      </p>
    </div>
  );
}

export default KycReviews;
