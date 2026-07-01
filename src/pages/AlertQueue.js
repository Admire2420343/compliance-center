import React, { useMemo, useState } from 'react';
import './AlertQueue.css';
import SummaryCard from '../components/SummaryCard';
import FilterSelect from '../components/FilterSelect';
import AlertTable from '../components/AlertTable';
import alerts from '../data/alerts';

const summaryCards = [
  { value: '5', label: 'NEW' },
  { value: '5', label: 'INVESTIGATING' },
  { value: '3', label: 'ESCALATED' },
  { value: '3', label: 'CLEARED' },
  { value: '4', label: 'CRITICAL SCORE', tone: 'critical' },
];

function AlertQueue() {
  const [typology, setTypology] = useState('All');
  const [segment, setSegment] = useState('SME');
  const [status, setStatus] = useState('All');

  const filteredAlerts = useMemo(() => {
    return alerts.filter((alert) => {
      const matchesTypology = typology === 'All' || alert.typology === typology;
      const matchesSegment = segment === 'SME' || alert.customerId.includes(segment);
      const matchesStatus = status === 'All' || alert.status === status;

      return matchesTypology && matchesSegment && matchesStatus;
    });
  }, [segment, status, typology]);

  return (
    <div className="alert-queue-page">
      <section className="page-header">
        <div className="page-header__content">
          <p className="page-header__breadcrumb">DETECT • TRANSACTION MONITORING</p>
          <h1 className="page-header__title">Alert Queue</h1>
          <p className="page-header__description">
            Behavioural and rules-based alerts from overnight and intraday monitoring. Select an alert to open the investigation panel and disposition it.
          </p>
        </div>

        <div className="page-header__actions">
          <button className="page-header__button page-header__button--secondary" type="button">
            Clear filters
          </button>
          <button className="page-header__button" type="button">
            Assign to me
          </button>
        </div>
      </section>

      <section className="alert-queue-kpis" aria-label="Alert queue summary cards">
        {summaryCards.map((card) => (
          <SummaryCard key={card.label} value={card.value} label={card.label} tone={card.tone} />
        ))}
      </section>

      <section className="alert-queue-filters" aria-label="Alert filters">
        <FilterSelect
          label="TYPOLOGY"
          value={typology}
          options={['All', 'Cash-Intensive', 'Rapid Movement']}
          onChange={(event) => setTypology(event.target.value)}
        />
        <FilterSelect
          label="SEGMENT"
          value={segment}
          options={['SME', 'Retail', 'Corporate']}
          onChange={(event) => setSegment(event.target.value)}
        />
        <FilterSelect
          label="STATUS"
          value={status}
          options={['All', 'Investigating', 'Cleared', 'New']}
          onChange={(event) => setStatus(event.target.value)}
        />
      </section>

      <section className="alert-queue-panel">
        <AlertTable alerts={filteredAlerts} />
      </section>

      <p className="alert-queue-footer">
        Showing {filteredAlerts.length} of {alerts.length} alerts. Disposition actions in the investigation panel update the queue and the command-center posture in real time (within this prototype session).
      </p>
    </div>
  );
}

export default AlertQueue;
