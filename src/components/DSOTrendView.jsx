import React from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, ReferenceLine } from 'recharts';
import MetricCard from './MetricCard.jsx';
import { soWhat } from '../data/narratives.js';
import { dsoHistory } from '../data/sampleData.js';

export default function DSOTrendView({ bare = false }) {
  const data = dsoHistory;
  const latest = data[data.length - 1].dso;
  const earliest = data[0].dso;

  const inner = (
    <>
      <div className="dso-meta">
        <span className="dso-meta__item">
          <span className="dso-meta__label">Current DSO</span>
          <span className="dso-meta__value dso-meta__value--bad">{latest}d</span>
        </span>
        <span className="dso-meta__item">
          <span className="dso-meta__label">Target</span>
          <span className="dso-meta__value">{'<'} 50d</span>
        </span>
        <span className="dso-meta__item">
          <span className="dso-meta__label">Change</span>
          <span className="dso-meta__value dso-meta__value--bad">+{latest - earliest}d since Feb</span>
        </span>
      </div>
      <ResponsiveContainer width="100%" height={160}>
        <LineChart data={data} margin={{ top: 8, right: 16, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
          <XAxis dataKey="period" tick={{ fontSize: 10, fill: 'var(--text-3)' }} axisLine={false} tickLine={false} />
          <YAxis domain={[40, 80]} tickFormatter={(v) => v + 'd'} tick={{ fontSize: 10, fill: 'var(--text-3)' }} axisLine={false} tickLine={false} />
          <Tooltip
            formatter={(v) => [v + ' days', 'DSO']}
            contentStyle={{ background: 'var(--card)', border: '1px solid var(--card-border)', borderRadius: 6, fontSize: 12, color: 'var(--text)' }}
          />
          <ReferenceLine y={50} stroke="rgba(82,196,122,0.4)" strokeDasharray="4 2"
            label={{ value: '50d target', fill: 'var(--sig-green)', fontSize: 9, position: 'insideTopRight' }} />
          <Line
            type="monotone" dataKey="dso"
            stroke="var(--sig-red)" strokeWidth={2}
            dot={{ r: 3, fill: 'var(--sig-red)', strokeWidth: 0 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </>
  );

  if (bare) return <div className="bare-chart">{inner}</div>;
  return <MetricCard title="Cash Timing -- DSO Trend" soWhat={soWhat.dso}>{inner}</MetricCard>;
}
