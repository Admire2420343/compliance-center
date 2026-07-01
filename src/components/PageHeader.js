import React from 'react';
import './PageHeader.css';

function PageHeader({ breadcrumb, title, description, buttonLabel, secondaryButtonLabel }) {
  return (
    <section className="page-header">
      <div className="page-header__content">
        <p className="page-header__breadcrumb">{breadcrumb || 'GOVERN • ASSURANCE'}</p>
        <h1 className="page-header__title">{title || 'Audit & Findings'}</h1>
        <p className="page-header__description">
          {description || 'Findings from internal audit, regulatory examinations, external audit and FIU feedback, with remediation tracking.'}
        </p>
      </div>

      <div className="page-header__actions">
        {secondaryButtonLabel ? (
          <button className="page-header__button page-header__button--secondary" type="button">
            {secondaryButtonLabel}
          </button>
        ) : null}

        <button className="page-header__button" type="button">
          {buttonLabel || 'Log finding'}
        </button>
      </div>
    </section>
  );
}

export default PageHeader;
