import React from 'react';
import PageHeader from '../components/PageHeader';
import StatCard from '../components/StatCard';
import FindingsTable from '../components/FindingsTable';
import ProgressBar from '../components/ProgressBar';

function AuditFindings() {
  return (
    <div className="audit-page">
      <PageHeader />

      <div className="audit-page__stats">
        <StatCard number="7" label="Open Findings" />
        <StatCard number="4" label="Critical / High" />
        <StatCard number="2" label="Overdue" />
        <StatCard number="1" label="Closed" />
      </div>

      <div className="audit-page__summary">
        <section className="audit-page__panel">
          <div className="audit-page__panel-header">
            <h3>Remediation coverage</h3>
            <p>Operational progress against current control actions.</p>
          </div>
          <div className="progress-list">
            <div className="progress-row">
              <span>Critical action plan</span>
              <ProgressBar percentage={82} />
            </div>
            <div className="progress-row">
              <span>Overdue remediation</span>
              <ProgressBar percentage={38} />
            </div>
            <div className="progress-row">
              <span>Weekly closure rate</span>
              <ProgressBar percentage={74} />
            </div>
          </div>
        </section>

        <section className="audit-page__panel audit-page__panel--focus">
          <div className="audit-page__panel-header">
            <h3>Watchlist</h3>
            <p>Escalations requiring review this shift.</p>
          </div>
          <ul className="audit-page__bullet-list">
            <li>3 customer screening exceptions</li>
            <li>2 sanctions screening misses</li>
            <li>1 unreviewed SAR draft</li>
          </ul>
        </section>
      </div>

      <FindingsTable />
    </div>
  );
}

export default AuditFindings;