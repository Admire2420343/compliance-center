import React from 'react';
import '../pages/AlertQueue.css';

function FilterSelect({ label, value, options, onChange }) {
  return (
    <label className="filter-select">
      <span className="filter-select__label">{label}</span>
      <select className="filter-select__control" value={value} onChange={onChange}>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}

export default FilterSelect;
