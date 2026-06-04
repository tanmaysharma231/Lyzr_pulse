import React, { useState } from 'react';
import useAgentRead from './lib/useAgentRead.js';
import AgentRead from './components/AgentRead.jsx';
import BusinessReviewBrief from './components/BusinessReviewBrief.jsx';
import AtRiskRevenueView from './components/AtRiskRevenueView.jsx';
import ConcentrationView from './components/ConcentrationView.jsx';
import DSOTrendView from './components/DSOTrendView.jsx';
import UnbilledRevenueView from './components/UnbilledRevenueView.jsx';
import MarginGapView from './components/MarginGapView.jsx';
import OKRStrip from './components/OKRStrip.jsx';
import About from './components/About.jsx';
import { summaryStats } from './lib/metrics.js';
import { customers, dsoHistory } from './data/sampleData.js';
import { formatUsd } from './lib/metrics.js';

const stats = summaryStats(customers, dsoHistory);
const TABS = ["The read", "See the flows"];

export default function App() {
  const { read, status } = useAgentRead();
  const [tab, setTab] = useState(0);

  const isLoaded = status !== 'thinking';

  return (
    <div className="app">
      {/* Header */}
      <header className="site-header">
        <div className="site-header__inner">
          <div className="site-header__brand">
            <span className="site-header__wordmark">Pulse</span>
            <span className="site-header__tagline">Operating Rhythm</span>
          </div>
          <nav className="site-header__nav">
            <a href="#read" className="site-header__link">The read</a>
            <a href="#flows" className="site-header__link">Flows</a>
            <a href="#about" className="site-header__link">About</a>
            <div className="live-dot" title="Live data" />
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="hero">
        <div className="hero__inner">
          <div className="hero__company-row">
            <span className="hero__company-name">NovaCortex AI</span>
            <span className="hero__sep">--</span>
            <span className="hero__week">Week of June 4, 2026</span>
            <span className="hero__sep">--</span>
            <span className="data-live-chip">
              <span className="data-live-chip__dot" />
              Data computed live
            </span>
          </div>
          <h1 className="hero__title">
            You've got the data.<br />
            <em>I've got the read.</em>
          </h1>
          <p className="hero__body">
            An operational agent that reads your revenue and operating books each week and tells
            you the two or three things that need you now -- with the reasoning, the numbers, and
            a drafted action for each.
          </p>
        </div>
      </section>

      {/* Agent presence + greeting */}
      <div className="agent-presence">
        <div className="agent-presence__inner">
          <div className="agent-avatar">
            <svg className="agent-avatar-icon" viewBox="0 0 16 16" fill="none">
              <circle cx="8" cy="6" r="3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M2 14c0-3.314 2.686-6 6-6s6 2.686 6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </div>
          {status === 'thinking' ? (
            <div className="thinking-dots">
              <span /><span /><span />
            </div>
          ) : (
            <p className="agent-greeting-text">
              {read?.agent_greeting || 'I read your books this morning. Here is what needs you this week.'}
            </p>
          )}
        </div>
      </div>

      {/* Tab bar -- always present */}
      <div className="tab-bar">
        <div className="tab-bar__inner">
          {TABS.map((label, i) => (
            <button
              key={i}
              className={'tab-btn' + (tab === i ? ' tab-btn--active' : '')}
              onClick={() => setTab(i)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab 0: The read */}
      {tab === 0 && (
        <main className="read-view" id="read">
          <div className="read-view__inner">
            <AgentRead read={read} status={status} />
            {isLoaded && <BusinessReviewBrief briefText={read?.business_review_brief} />}
          </div>
        </main>
      )}

      {/* Tab 1: See the flows */}
      {tab === 1 && (
        <main className="metrics-view" id="flows">
          <div className="summary-strip">
            <div className="summary-strip__inner">
              <div className="summary-kpi summary-kpi--alert">
                <span className="summary-kpi__label">Total ARR</span>
                <span className="summary-kpi__value">{formatUsd(stats.totalArr)}</span>
              </div>
              <div className="summary-kpi summary-kpi--warn">
                <span className="summary-kpi__label">ARR gap to goal</span>
                <span className="summary-kpi__value">{formatUsd(stats.arrGap)}</span>
              </div>
              <div className="summary-kpi summary-kpi--alert">
                <span className="summary-kpi__label">AR outstanding</span>
                <span className="summary-kpi__value">{formatUsd(stats.arTotal)}</span>
              </div>
              <div className="summary-kpi summary-kpi--warn">
                <span className="summary-kpi__label">DSO (current)</span>
                <span className="summary-kpi__value">{stats.latestDso}d</span>
              </div>
              <div className="summary-kpi">
                <span className="summary-kpi__label">Unbilled</span>
                <span className="summary-kpi__value">{formatUsd(stats.unbilledTotal)}</span>
              </div>
              <div className="summary-kpi summary-kpi--warn">
                <span className="summary-kpi__label">Platform rev %</span>
                <span className="summary-kpi__value">{Math.round(stats.platformRevenuePct * 100)}%</span>
              </div>
            </div>
          </div>

          <div className="metrics-inner">
            <OKRStrip />
            <div className="dashboard">
              <div className="dashboard__grid">
                <AtRiskRevenueView />
                <ConcentrationView />
                <DSOTrendView />
                <UnbilledRevenueView />
              </div>
              <div className="dashboard__full">
                <MarginGapView />
              </div>
            </div>
          </div>
        </main>
      )}

      {/* About */}
      <div id="about">
        <About />
      </div>

      <footer className="site-footer">
        Pulse -- built by Tanmay Sharma
      </footer>
    </div>
  );
}
