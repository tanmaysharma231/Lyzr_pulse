import React from 'react';

export default function MetricCard({ title, soWhat, children }) {
  return (
    <div className="metric-card">
      <div className="metric-card__title">{title}</div>
      <div className="metric-card__chart">{children}</div>
      <div className="metric-card__sowhat">
        <span className="metric-card__sowhat-label">Read</span>
        <span className="metric-card__sowhat-text">{soWhat}</span>
      </div>
    </div>
  );
}
