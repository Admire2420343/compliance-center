import React from 'react';
import './CasesSar.css';
import SummaryCard from '../components/SummaryCard';
import CasesTable from '../components/CasesTable';
import cases from '../data/cases';

const summaryCards = [
  { value: '6', label: 'OPEN CASES' },
  { value: '3', label: 'AWAITING MLRO' },
  { value: '2', label: 'SARS FILED' },
  { value: '5', label: 'SARS IN PROGRESS' },
];

function CasesSar() {
  return (
    <div className="cases-page">
      <section className="page-header">
        <div className="page-header__content">
          <p className="page-header__breadcrumb">INVESTIGATE • CASE MANAGEMENT</p>
          <h1 className="page-header__title">Cases &amp; SARs</h1>
          <p className="page-header__description">
            Investigations opened from escalated alerts, with suspicious-activity reporting to the Financial Intelligence Unit. Track adjudication and filing deadlines.
          </p>
        </div>

        <div className="page-header__actions">
          <button className="page-header__button" type="button">
            Open case
          </button>
        </div>
      </section>

      <section className="cases-page__stats" aria-label="Case summary cards">
        {summaryCards.map((card) => (
          <SummaryCard key={card.label} value={card.value} label={card.label} />
        ))}
      </section>

      <section className="cases-page__panel">
        <CasesTable cases={cases} />
      </section>

      <p className="cases-page__footer">
        SAR/STR obligations follow the FIU reporting regime. Filing is a regulated action; this prototype illustrates workflow state only. Select a case to open the investigation panel.
      </p>
    </div>
  );
}

export default CasesSar;
