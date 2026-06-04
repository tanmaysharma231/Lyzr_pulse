import React from 'react';
import { BarChart, Bar, Cell, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from 'recharts';
import MetricCard from './MetricCard.jsx';
import { marginGap, formatUsd } from '../lib/metrics.js';
import { soWhat, buildMixInsight } from '../data/narratives.js';
import { customers } from '../data/sampleData.js';

export default function MarginGapView({ bare = false }) {
  const data = marginGap(customers);

  const chartData = data.map((r) => ({
    name: r.customer.split(' ')[0],
    planned: Math.round(r.plannedMargin * 100),
    actual: Math.round(r.actualMargin * 100),
    gap: r.gap,
  }));

  const inner = (
    <>
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={chartData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
          <XAxis dataKey="name" tick={{ fontSize: 10, fill: 'var(--text-3)' }} axisLine={false} tickLine={false} />
          <YAxis tickFormatter={(v) => v + '%'} tick={{ fontSize: 10, fill: 'var(--text-3)' }} domain={[0, 90]} axisLine={false} tickLine={false} />
          <Tooltip
            formatter={(value, name) => [value + '%', name === 'planned' ? 'Planned' : 'Actual']}
            contentStyle={{ background: 'var(--card)', border: '1px solid var(--card-border)', borderRadius: 6, fontSize: 12, color: 'var(--text)' }}
          />
          <Legend wrapperStyle={{ fontSize: 11, color: 'var(--text-3)' }} />
          <Bar dataKey="planned" fill="var(--chart-muted)" name="Planned" radius={[3, 3, 0, 0]} />
          <Bar dataKey="actual" name="Actual" radius={[3, 3, 0, 0]}>
            {chartData.map((entry, i) => (
              <Cell key={i} fill={entry.gap < 0 ? 'var(--sig-red)' : 'var(--sig-green)'} opacity={0.85} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>

      <div className="build-mix-panel">
        <div className="build-mix-panel__header">Build mix -- platform vs bespoke</div>
        <div className="build-mix-panel__rows">
          {data.map((r) => (
            <div key={r.customer} className="build-mix-row">
              <span className="build-mix-row__name">{r.customer.split(' ')[0]}</span>
              <div className="build-mix-row__bar-wrap">
                <div className="build-mix-row__bar build-mix-row__bar--platform"
                  style={{ width: r.platformPct + '%' }} title={'Platform ' + r.platformPct + '%'} />
                <div className="build-mix-row__bar build-mix-row__bar--custom"
                  style={{ width: r.bespokePct + '%' }} title={'Bespoke ' + r.bespokePct + '%'} />
              </div>
              <span className={'build-mix-row__gap ' + (r.gap < 0 ? 'build-mix-row__gap--bad' : 'build-mix-row__gap--good')}>
                {r.gap >= 0 ? '+' : ''}{Math.round(r.gap * 100)}pts
              </span>
            </div>
          ))}
        </div>
        <div className="build-mix-panel__insight">{buildMixInsight}</div>
      </div>
    </>
  );

  if (bare) return <div className="bare-chart">{inner}</div>;
  return <MetricCard title="Margin Gap" soWhat={soWhat.marginGap}>{inner}</MetricCard>;
}
