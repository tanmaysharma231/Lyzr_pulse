import React, { useState } from 'react';
import AtRiskRevenueView from './AtRiskRevenueView.jsx';
import ConcentrationView from './ConcentrationView.jsx';
import DSOTrendView from './DSOTrendView.jsx';
import UnbilledRevenueView from './UnbilledRevenueView.jsx';
import MarginGapView from './MarginGapView.jsx';

const CHART_MAP = {
  at_risk_revenue: AtRiskRevenueView,
  concentration:   ConcentrationView,
  dso:             DSOTrendView,
  unbilled:        UnbilledRevenueView,
  margin_gap:      MarginGapView,
};

const BADGE_CLASS = { high: 'badge badge--high', medium: 'badge badge--medium', low: 'badge badge--low' };
const BADGE_LABEL = { high: 'HIGH', medium: 'WATCH', low: 'CASH' };

function CopyButton({ text }) {
  const [copied, setCopied] = useState(false);
  function handleCopy() {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }
  return (
    <button className="copy-btn" onClick={handleCopy}>
      {copied ? 'Copied' : 'Copy message'}
    </button>
  );
}

export default function RecommendationCard({ rec, index }) {
  const [expanded, setExpanded] = useState(false);
  const LinkedChart = CHART_MAP[rec.linked_view];
  const delay = index * 0.12 + 's';

  return (
    <div
      className={'rec-card rec-card--' + rec.severity}
      style={{ animationDelay: delay }}
    >
      <div>
        <div className="rec-card__meta">
          <span className={BADGE_CLASS[rec.severity]}>{BADGE_LABEL[rec.severity]}</span>
          <span className="rec-card__index">0{index + 1}</span>
        </div>
        <h3 className="rec-card__title">{rec.title}</h3>
      </div>

      <p className="rec-card__situation">{rec.situation}</p>

      <div className="rec-card__sowhat">
        <span className="rec-card__sowhat-label">Why it matters</span>
        <span className="rec-card__sowhat-text">{rec.so_what}</span>
      </div>

      <div className="rec-card__action-block">
        <div className="rec-card__action-label">Drafted action</div>
        <pre className="rec-card__action-text">{rec.drafted_action}</pre>
        <div className="rec-card__action-footer">
          <CopyButton text={rec.drafted_action} />
        </div>
      </div>

      <button
        className="rec-card__expand-btn"
        onClick={() => setExpanded((e) => !e)}
      >
        {expanded ? '- Hide data' : '+ The data behind this'}
      </button>

      {expanded && (
        <div className="rec-card__evidence">
          <div className="evidence-table">
            <div className="evidence-table__header">
              <span>Metric</span><span>Value</span><span>Account</span>
            </div>
            {rec.evidence.map((e, i) => (
              <div key={i} className="evidence-table__row">
                <span style={{ color: 'var(--text-2)' }}>{e.metric}</span>
                <span className="evidence-table__value">{e.value}</span>
                <span className="evidence-table__account">{e.account}</span>
              </div>
            ))}
          </div>
          {LinkedChart && (
            <div>
              <div className="rec-card__chart-label">Source view</div>
              <LinkedChart bare />
            </div>
          )}
        </div>
      )}
    </div>
  );
}
