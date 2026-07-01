import React from 'react';
import './App.css';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import CommandCenter from './pages/CommandCenter';
import AuditFindings from './pages/AuditFindings';
import AlertQueue from './pages/AlertQueue';
import CasesSar from './pages/CasesSar';
import RegulatoryReturns from './pages/RegulatoryReturns'; 
import KycReviews from './pages/KycReviews';
import SanctionsPep from './pages/SanctionsPep';
import RiskAssesment from './pages/RiskAssesment';
import ControlsAttestations from './pages/ControlsAttestations';

const pages = {
  commandCenter: {
    title: 'Command Center',
    subtitle: 'Overview',
    component: <CommandCenter />,
  },
  auditFindings: {
    title: 'Audit & Findings',
    subtitle: 'Governance',
    component: <AuditFindings />,
  },
  alertQueue: {
    title: 'Alert Queue',
    subtitle: 'Detect',
    component: <AlertQueue />,
  },
  casesSar: {
    title: 'Cases & SARs',
    subtitle: 'Investigate',
    component: <CasesSar />,
  },
  regulatoryReturns: {
    title: 'Regulatory Returns',
    subtitle: 'Report',
    component: <RegulatoryReturns />,
  },
  kycReviews: {
    title: 'KYC Reviews',
    subtitle: 'Assess',
    component: <KycReviews />,
  },
  sanctionsPep: {
    title: 'Sanctions & PEP',
    subtitle: 'Monitor',
    component: <SanctionsPep />,
  },
  riskAssessment: {
    title: 'Risk Assessment',
    subtitle: 'Evaluate',
    component: <RiskAssesment/>,
  },
  controlsAttestations: {
    title: 'Controls & Attestations',
    subtitle: 'Govern',
    component: <ControlsAttestations />,
  },
};

function App() {
  const [activePage, setActivePage] = React.useState('commandCenter'); 
  const currentPage = pages[activePage];

  return (
    <div className="app-shell">
      <Sidebar selectedPage={activePage} onSelectPage={setActivePage} />

      <div className="main-shell">
        <Navbar title={currentPage.title} subtitle={currentPage.subtitle} />

        <main className="dashboard-main">
          {currentPage.component}
        </main>
      </div>
    </div>
  );
}

export default App;