import React from "react";
import "./RiskAssesment.css";

import {
  riskCards,
  countryRisk,
  segmentRisk,
} from "../data/riskData";

const RiskCard = ({ card }) => {
  return (
    <div className="risk-card">
      <div className={`circle ${card.color}`}>
        <span>{card.percentage}%</span>
      </div>

      <div className="risk-card-content">
        <h5>{card.title}</h5>
        <h2>{card.value}</h2>
        <p>{card.subtitle}</p>
      </div>
    </div>
  );
};

function RiskAssessment() {
  return (
    <div className="risk-container">

      {/* Header */}

      <div className="page-header">

        <div>
          <p className="page-tag">
            REPORT • ENTERPRISE-WIDE RISK
          </p>

          <h1>Risk Assessment</h1>

          <p className="page-description">
            Inherent financial-crime risk across customer
            segments and geographies, feeding the annual
            Enterprise-Wide Risk Assessment (EWRA) and the
            institutional posture shown on the Command Center.
          </p>
        </div>

        <button className="export-btn">
          Export EWRA Extract
        </button>

      </div>

      {/* KPI CARDS */}

      <div className="risk-cards">
        {riskCards.map((card) => (
          <RiskCard
            key={card.id}
            card={card}
          />
        ))}
      </div>

      {/* Main Content */}

      <div className="risk-grid">

        {/* Country Risk */}

        <div className="country-card">

          <div className="card-header">
            <h3>Country / Jurisdiction Risk</h3>
            <span>Exposure-weighted</span>
          </div>

          <table>

            <thead>
              <tr>
                <th>Jurisdiction</th>
                <th>Risk Rating</th>
                <th>Exposure</th>
                <th>Basis</th>
              </tr>
            </thead>

            <tbody>

              {countryRisk.map((country) => (

                <tr key={country.id}>

                  <td>{country.jurisdiction}</td>

                  <td>
                    <span className={`badge ${country.rating.toLowerCase()}`}>
                      {country.rating}
                    </span>
                  </td>

                  <td>{country.exposure}</td>

                  <td>{country.basis}</td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

        {/* Segment Risk */}

        <div className="segment-card">

          <div className="card-header">
            <h3>Inherent Risk by Segment</h3>
            <span>Alert-weighted</span>
          </div>

          {segmentRisk.map((segment) => (

            <div
              key={segment.id}
              className="segment-row"
            >

              <span className="segment-name">
                {segment.segment}
              </span>

              <div className="progress-bar">

                <div
                  className="progress-fill"
                  style={{
                    width: segment.width,
                    backgroundColor: segment.color,
                  }}
                />

              </div>

              <span className="segment-score">
                {segment.score}
              </span>

            </div>

          ))}

        </div>

      </div>

      {/* Footer */}

      <div className="footer-note">

        Ratings are illustrative. A live Enterprise-Wide Risk Assessment
        would combine customer, product, geography and transaction risks
        before applying control effectiveness to derive residual risk.

      </div>

    </div>
  );
}

export default RiskAssessment;