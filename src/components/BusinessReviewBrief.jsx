import React from 'react';

export default function BusinessReviewBrief({ briefText }) {
  if (!briefText) return null;
  return (
    <section className="panel--brief">
      <div className="brief-header">
        <h2>Business Review Brief</h2>
        <span className="brief-period">NovaCortex AI -- Week of Jun 4, 2026</span>
      </div>
      <p className="brief-intro">
        Agent-synthesized narrative -- the week's headline read. Meeting-prep output.
      </p>
      <p className="brief-body">{briefText}</p>
    </section>
  );
}
