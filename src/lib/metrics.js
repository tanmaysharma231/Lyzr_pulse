// metrics.js -- pure compute over the Lyzr-shaped dataset.
// All display values derived here; no hardcoded numbers in components.

import { ARR_GOAL } from '../data/sampleData.js';

// ---- formatters -------------------------------------------------------------

export function formatUsd(n) {
  if (n >= 1_000_000) return '$' + (n / 1_000_000).toFixed(2).replace(/\.?0+$/, '') + 'M';
  if (n >= 1_000)     return '$' + Math.round(n / 1_000) + 'K';
  return '$' + n.toFixed(0);
}

export function formatPct(n) {
  return (n * 100).toFixed(0) + '%';
}

// ---- view 1: At-Risk Revenue ------------------------------------------------
// Returns all accounts with an open invoice, sorted worst-first.
// critical = daysOverdue >= 90.

export function atRiskRevenue(customers) {
  return customers
    .filter((c) => c.openInvoice)
    .map((c) => ({
      customer: c.name,
      type: c.type,
      amount: c.openInvoice.amount,
      daysOverdue: c.openInvoice.daysOverdue,
      critical: c.openInvoice.daysOverdue >= 90,
    }))
    .sort((a, b) => b.daysOverdue - a.daysOverdue);
}

// ---- view 2: Concentration --------------------------------------------------

export function concentration(customers) {
  const total = customers.reduce((s, c) => s + c.arr, 0);
  const sorted = [...customers].sort((a, b) => b.arr - a.arr);
  let cum = 0;
  return sorted.map((c, i) => {
    cum += c.arr;
    return {
      rank: i + 1,
      customer: c.name,
      arr: c.arr,
      arrPct: c.arr / total,
      cumulativePct: cum / total,
    };
  });
}

export function totalArr(customers) {
  return customers.reduce((s, c) => s + c.arr, 0);
}

// ---- view 3: DSO Trend ------------------------------------------------------

export function dsoTrend(dsoHistory) {
  return dsoHistory;
}

// ---- view 4: Unbilled Revenue -----------------------------------------------

export function unbilledRevenue(customers) {
  const rows = customers
    .filter((c) => c.unbilled > 0)
    .sort((a, b) => b.unbilled - a.unbilled)
    .map((c) => ({ customer: c.name, unbilled: c.unbilled, type: c.type }));
  const total = rows.reduce((s, r) => s + r.unbilled, 0);
  return { rows, total };
}

// ---- view 5: Margin Gap -----------------------------------------------------
// Excludes Northwind (null margins).

export function marginGap(customers) {
  return customers
    .filter((c) => c.plannedMargin !== null && c.actualMargin !== null)
    .map((c) => ({
      customer: c.name,
      type: c.type,
      plannedMargin: c.plannedMargin,
      actualMargin: c.actualMargin,
      gap: c.actualMargin - c.plannedMargin,
      bespokePct: c.bespokePct,
      platformPct: 100 - c.bespokePct,
    }))
    .sort((a, b) => a.gap - b.gap);
}

// ---- Platform revenue % -----------------------------------------------------
// Platform revenue = arr * (platformPct / 100)

export function platformRevenuePct(customers) {
  const total = totalArr(customers);
  const platform = customers.reduce((s, c) => s + c.arr * ((100 - c.bespokePct) / 100), 0);
  return platform / total;
}

// ---- Summary ----------------------------------------------------------------

export function summaryStats(customers, dsoHistory) {
  const arr = totalArr(customers);
  const arItems = atRiskRevenue(customers);
  const arTotal = arItems.reduce((s, r) => s + r.amount, 0);
  const { total: unbilledTotal } = unbilledRevenue(customers);
  const mg = marginGap(customers);
  const negGapCount = mg.filter((m) => m.gap < 0).length;
  const latestDso = dsoHistory[dsoHistory.length - 1].dso;
  const earliestDso = dsoHistory[0].dso;
  const conc = concentration(customers);
  const top2Pct = conc.slice(0, 2).reduce((s, r) => s + r.arrPct, 0);
  const platPct = platformRevenuePct(customers);

  return {
    totalArr: arr,
    arrGoal: ARR_GOAL,
    arrGap: ARR_GOAL - arr,
    arTotal,
    arCount: arItems.length,
    unbilledTotal,
    negGapCount,
    latestDso,
    earliestDso,
    top2Pct,
    top2Names: conc.slice(0, 2).map((r) => r.customer),
    platformRevenuePct: platPct,
  };
}
