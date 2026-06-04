import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import MetricCard from './MetricCard.jsx';
import { atRiskRevenue, formatUsd } from '../lib/metrics.js';
import { soWhat } from '../data/narratives.js';
import { customers } from '../data/sampleData.js';

export default function AtRiskRevenueView({ bare = false }) {
  const items = atRiskRevenue(customers);
  const total = items.reduce((s, r) => s + r.amount, 0);

  const chartData = items.map((r) => ({
    name: r.customer.split(' ')[0],
    amount: r.amount,
    critical: r.critical,
    daysOverdue: r.daysOverdue,
  }));

  const inner = (
    <>
      <div className="ar-table">
        <div className="ar-table__header">
          <span>Account</span><span>Amount</span><span>Days overdue</span>
        </div>
        {items.map((r) => (
          <div key={r.customer} className="ar-table__row">
            <span className="ar-table__customer">{r.customer}</span>
            <span className="ar-table__amount" style={{ color: r.critical ? 'var(--sig-red)' : 'var(--sig-amber)' }}>
              {formatUsd(r.amount)}
            </span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: r.critical ? 'var(--sig-red)' : 'var(--sig-amber)' }}>
              {r.daysOverdue}d {r.critical ? '-- critical' : '-- watch'}
            </span>
          </div>
        ))}
        <div className="ar-table__row ar-table__row--total">
          <span style={{ color: 'var(--text-2)' }}>Total outstanding</span>
          <span className="ar-table__amount--total">{formatUsd(total)}</span>
          <span />
        </div>
      </div>
      <ResponsiveContainer width="100%" height={100}>
        <BarChart data={chartData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
          <XAxis dataKey="name" tick={{ fontSize: 10, fill: 'var(--text-3)' }} axisLine={false} tickLine={false} />
          <YAxis hide />
          <Tooltip
            formatter={(v) => formatUsd(v)}
            contentStyle={{ background: 'var(--card)', border: '1px solid var(--card-border)', borderRadius: 6, fontSize: 12, color: 'var(--text)' }}
            labelStyle={{ color: 'var(--text-2)' }}
          />
          <Bar dataKey="amount" radius={[3, 3, 0, 0]}>
            {chartData.map((entry, i) => (
              <Cell key={i} fill={entry.critical ? 'var(--sig-red)' : 'var(--sig-amber)'} opacity={0.85} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </>
  );

  if (bare) return <div className="bare-chart">{inner}</div>;
  return <MetricCard title="At-Risk Revenue" soWhat={soWhat.atRisk}>{inner}</MetricCard>;
}
