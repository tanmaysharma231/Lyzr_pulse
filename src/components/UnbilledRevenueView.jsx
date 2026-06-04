import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import MetricCard from './MetricCard.jsx';
import { unbilledRevenue, formatUsd } from '../lib/metrics.js';
import { soWhat } from '../data/narratives.js';
import { customers } from '../data/sampleData.js';

export default function UnbilledRevenueView({ bare = false }) {
  const { rows, total } = unbilledRevenue(customers);
  const chartData = rows.map((r) => ({
    name: r.customer.split(' ')[0],
    amount: r.unbilled,
  }));

  const inner = (
    <>
      <div className="unbilled-total">
        <span className="unbilled-total__label">Total un-invoiced</span>
        <span className="unbilled-total__value">{formatUsd(total)}</span>
      </div>
      <ResponsiveContainer width="100%" height={140}>
        <BarChart data={chartData} layout="vertical" margin={{ top: 4, right: 56, left: 4, bottom: 0 }}>
          <XAxis type="number" hide />
          <YAxis type="category" dataKey="name" width={72} tick={{ fontSize: 11, fill: 'var(--text-3)' }} axisLine={false} tickLine={false} />
          <Tooltip
            formatter={(v) => [formatUsd(v), 'Unbilled']}
            contentStyle={{ background: 'var(--card)', border: '1px solid var(--card-border)', borderRadius: 6, fontSize: 12, color: 'var(--text)' }}
          />
          <Bar dataKey="amount" fill="var(--accent)" opacity={0.8} radius={[0, 3, 3, 0]}
            label={{ position: 'right', formatter: (v) => formatUsd(v), fontSize: 10, fill: 'var(--text-3)', fontFamily: 'var(--font-mono)' }} />
        </BarChart>
      </ResponsiveContainer>
    </>
  );

  if (bare) return <div className="bare-chart">{inner}</div>;
  return <MetricCard title="Unbilled Revenue" soWhat={soWhat.unbilled}>{inner}</MetricCard>;
}
