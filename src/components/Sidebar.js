import React from 'react';
import './Sidebar.css';
import {
  FaChevronRight,
  FaShieldAlt,
  FaArchive,
  FaExclamationTriangle,
  FaBriefcase,
  FaUser,
  FaBan,
  FaFileAlt,
  FaChartLine,
  FaIdCard,
  FaSearch,
  
} from 'react-icons/fa';

const sections = [
  {
    title: 'OVERVIEW',
    items: [{ label: 'Command Center', icon: FaArchive }],
  },
  {
    title: 'DETECT',
    items: [{ label: 'Alert Queue', icon: FaExclamationTriangle, badge: '5' }],
  },
  {
    title: 'INVESTIGATE',
    items: [
      { label: 'Cases & SARs', icon: FaBriefcase, badge: '6' },
      { label: 'KYC / CDD Reviews', icon: FaUser, badge: '3' },
    ],
  },
  {
    title: 'DETECT',
    items: [{ label: 'Sanctions & PEP', icon: FaBan, badge: '5' }],
  },
  {
    title: 'REPORT',
    items: [
      { label: 'Regulatory Returns', icon: FaFileAlt, badge: '2' },
      { label: 'Risk Assessment', icon: FaChartLine},
    ],
  },
  
  {
    title: 'GOVERN',
    items: [
      { label: 'Controls & Attestations', icon: FaIdCard, badge: '4' },
      { label: 'Audit & Findings', icon: FaSearch, badge: '7', active: true },
    ],
  },
];

function SidebarHeader({ offset }) {
  return (
    <div
      className="sidebar__header"
      style={{ transform: `translateY(-${offset}px)` }}
    >
      <div className="sidebar__brand">
        <div className="sidebar__brand-icon">
          <FaShieldAlt />
        </div>

        <div>
          <h2>Sentinel</h2>
          <p>COMPLIANCE CENTER</p>
        </div>
      </div>
    </div>
  );
}

function SidebarNavigation({ selectedPage, onSelectPage }) {
  return (
    <nav className="sidebar__nav" aria-label="Compliance navigation">
      {sections.map((section) => (
        <div key={section.title} className="sidebar__section">
          <p className="sidebar__section-title">{section.title}</p>

          {section.items.map((item) => {
            const Icon = item.icon;
            const isActive =
              (item.label === 'Audit & Findings' && selectedPage === 'auditFindings') ||
              (item.label === 'Command Center' && selectedPage === 'commandCenter') ||
              (item.label === 'Cases & SARs' && selectedPage === 'casesSar') ||
              (item.label === 'Regulatory Returns' && selectedPage === 'regulatoryReturns') ||
              (item.label === 'KYC / CDD Reviews' && selectedPage === 'kycReviews') ||
              (item.label === 'Sanctions & PEP' && selectedPage === 'sanctionsPep') ||
              (item.label === 'Risk Assessment' && selectedPage === 'riskAssessment') ||
              (item.label === 'Controls & Attestations' && selectedPage === 'controlsAttestations') ||
               
              (item.label === 'Alert Queue' && selectedPage === 'alertQueue');

            return (
              <button
                key={item.label}
                className={`sidebar__nav-item ${isActive ? 'active' : ''}`}
                type="button"
                onClick={() => {
                  if (item.label === 'Audit & Findings') {
                    onSelectPage('auditFindings');
                  } else if (item.label === 'Alert Queue') {
                    onSelectPage('alertQueue');
                  } else if (item.label === 'Cases & SARs') {
                    onSelectPage('casesSar');
                  }else if (item.label === 'KYC / CDD Reviews') {
                    onSelectPage('kycReviews');
                  } else if (item.label === 'Sanctions & PEP') {
                    onSelectPage('sanctionsPep');
                  } else if (item.label === 'Risk Assessment') {
                    onSelectPage('riskAssessment');
                  } else if (item.label === 'Regulatory Returns') {
                    onSelectPage('regulatoryReturns'); 
                  } else if (item.label === 'Controls & Attestations') {
                    onSelectPage('controlsAttestations');
                  } else {
                    onSelectPage('commandCenter');
                  }
                }}
              >
                <span className="sidebar__nav-item__icon">
                  <Icon />
                </span>
                <span className="sidebar__nav-item__label">{item.label}</span>
                {item.badge ? (
  <span
    className="sidebar__badge"
    style={{
      background:
        item.label === "Alert Queue" ||
        item.label === "Audit & Findings" ||
        item.label === "Sanctions & PEP"
          ? "#DC2626" // Red

          : item.label === "Cases & SARs"
          ? "#1E3A8A" // Dark Navy Blue

          : "#D97706", // Amber

      color: "#FFFFFF",
    }}
  >
    {item.badge}
  </span>
) : null}
                {isActive ? <FaChevronRight className="sidebar__chevron" /> : null}
              </button>
            );
          })}
        </div>
      ))}
    </nav>
  );
}

function Sidebar({ selectedPage, onSelectPage }) {
  const [offset, setOffset] = React.useState(0);

React.useEffect(() => {
  const handleScroll = () => {
    setOffset(Math.min(window.scrollY * 0.35, 70));
  };

  window.addEventListener("scroll", handleScroll, { passive: true });

  return () => window.removeEventListener("scroll", handleScroll);
}, []);
  return (
    <div className="sidebar-wrapper">

     

     <aside className="sidebar">

  <SidebarHeader offset={offset} />

  <div className="sidebar__content">
    <SidebarNavigation
      selectedPage={selectedPage}
      onSelectPage={onSelectPage}
    />
  </div>

  <div className="sidebar__footer">
    <div className="sidebar__footer-dot" />
    <div>
      <strong>R. Ncube</strong>
      <p>MLRO • Financial Crime</p>
    </div>
  </div>

</aside>
    </div>
  );
}
export default Sidebar;
