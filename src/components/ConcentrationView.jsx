import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, LabelList } from 'recharts';
import MetricCard from './MetricCard.jsx';
import { concentration, formatUsd } from '../lib/metrics.js';
import { soWhat } from '../data/narratives.js';
import { customers } from '../data/sampleData.js';

export default function ConcentrationView({ bare = false }) {
  const data = concentration(customers);
  const top2Pct = Math.round(data[1].cumulativePct * 100);

  const chartData = data.map((r, i) => ({
    name: r.customer.split(' ')[0],
    arr: r.arr,
    cumPct: Math.round(r.cumulativePct * 100),
    color: i === 0
      ? 'var(--accent)'
      : i === 1
      ? 'rgba(224,168,78,0.5)'
      : 'var(--chart-muted)',
  }));

  const inner = (
    <>
      <div className="conc-summary">
        <div className="conc-header-row">
          <span className="conc-title">Pareto / 80-20 View</span>
          <span className="badge badge--high" style={{ color: 'var(--sig-amber)', borderColor: 'rgba(224,168,78,0.25)', background: 'var(--sig-amber-bg)' }}>
            Top 2 = {top2Pct}% of ARR
          </span>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={190}>
        <BarChart data={chartData} margin={{ top: 20, right: 8, left: 0, bottom: 0 }}>
          <XAxis dataKey="name" tick={{ fontSize: 10, fill: 'var(--text-3)' }} axisLine={false} tickLine={false} />
          <YAxis tickFormatter={(v) => formatUsd(v)} tick={{ fontSize: 9, fill: 'var(--text-3)' }} width={44} axisLine={false} tickLine={false} />
          <Tooltip
            formatter={(v) => [formatUsd(v), 'ARR']}
            contentStyle={{ background: 'var(--card)', border: '1px solid var(--card-border)', borderRadius: 6, fontSize: 12, color: 'var(--text)' }}
          />
          <Bar dataKey="arr" radius={[3, 3, 0, 0]}>
            {chartData.map((entry, i) => (
              <Cell key={i} fill={entry.color} />
            ))}
            <LabelList
              dataKey="cumPct"
              position="top"
              formatter={(v) => v + '%'}
              style={{ fontSize: 9, fill: 'var(--text-3)', fontFamily: 'var(--font-mono)' }}
            />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
      <div className="conc-legend">
        <span className="conc-legend__item"><span className="conc-legend__dot conc-legend__dot--high" />#1 account</span>
        <span className="conc-legend__item"><span className="conc-legend__dot conc-legend__dot--mid" />#2 account</span>
        <span className="conc-legend__item"><span className="conc-legend__dot conc-legend__dot--low" />Rest</span>
        <span className="conc-legend__note">labels = cumulative ARR share</span>
      </div>
    </>
  );

  if (bare) return <div className="bare-chart">{inner}</div>;
  return <MetricCard title="Concentration Risk" soWhat={soWhat.concentration}>{inner}</MetricCard>;
}
