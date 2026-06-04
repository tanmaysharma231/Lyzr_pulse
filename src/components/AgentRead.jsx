import React from 'react';
import RecommendationCard from './RecommendationCard.jsx';

const STATUS_LABEL = {
  live:     'live',
  fallback: 'baked fallback',
  cached:   'cached',
};

export default function AgentRead({ read, status }) {
  if (status === 'thinking' || !read) {
    return (
      <div className="agent-read">
        <div className="agent-read__heading-row">
          <h2 className="agent-read__heading">What needs you this week</h2>
        </div>
        <p className="agent-read__subhead">Agent is reading the data...</p>
        <div className="recs-list">
          {[0,1,2].map((i) => (
            <div key={i} className="rec-card rec-card--skeleton" style={{ height: 140, opacity: 0.18 + i * 0.05, animationDelay: i * 0.1 + 's' }} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="agent-read" id="read">
      <div className="agent-read__heading-row">
        <h2 className="agent-read__heading">What needs you this week</h2>
        <span className={'source-chip source-chip--' + status}>
          {STATUS_LABEL[status] || status}
        </span>
      </div>
      <p className="agent-read__subhead">
        {read.recommendations.length} items, ranked by business impact. Expand any to see the data behind the call.
      </p>
      <div className="recs-list">
        {read.recommendations.map((rec, i) => (
          <RecommendationCard key={rec.id} rec={rec} index={i} />
        ))}
      </div>
    </div>
  );
}
