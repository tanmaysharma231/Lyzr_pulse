import React from 'react';
import { okrs } from '../data/sampleData.js';

const STATUS_CLASS = {
  'on-track': 'okr-chip okr-chip--green',
  'at-risk':  'okr-chip okr-chip--amber',
  'off-track':'okr-chip okr-chip--red',
};
const STATUS_LABEL = {
  'on-track': 'On track',
  'at-risk':  'At risk',
  'off-track':'Off track',
};

export default function OKRStrip() {
  return (
    <div className="okr-strip">
      <div className="okr-strip__label">OKR status</div>
      <div className="okr-strip__items">
        {okrs.map((o) => (
          <div key={o.id} className="okr-item">
            <span className={STATUS_CLASS[o.status]}>{STATUS_LABEL[o.status]}</span>
            <span className="okr-item__objective">{o.objective}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
