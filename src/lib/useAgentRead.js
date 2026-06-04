// useAgentRead.js -- auto-triggers on mount. Enforces a minimum "thinking"
// duration so the materialize animation reads as intentional even on cache hits.
// status: 'thinking' | 'live' | 'fallback' | 'cached'

import { useState, useEffect, useRef } from 'react';
import fallbackRead from '../data/fallbackRead.js';
import { customers, dsoHistory, okrs } from '../data/sampleData.js';
import {
  atRiskRevenue, concentration, unbilledRevenue,
  marginGap, summaryStats,
} from './metrics.js';

const CACHE_KEY = 'pulse_read_v2';
const TIMEOUT_MS = 20000;
const MIN_THINKING_MS = 700;

function buildPayload() {
  const ar = atRiskRevenue(customers);
  const conc = concentration(customers);
  const ub = unbilledRevenue(customers);
  const mg = marginGap(customers);
  const stats = summaryStats(customers, dsoHistory);

  return {
    company: 'NovaCortex AI (Lyzr-shaped Series A)',
    period: 'Week of June 4, 2026',
    totalArr: stats.totalArr,
    arrGoal: stats.arrGoal,
    accounts: customers.map((c) => ({
      name: c.name,
      type: c.type,
      arr: c.arr,
      openInvoice: c.openInvoice,
      unbilled: c.unbilled,
      plannedMarginPct: c.plannedMargin !== null ? Math.round(c.plannedMargin * 100) : null,
      actualMarginPct: c.actualMargin !== null ? Math.round(c.actualMargin * 100) : null,
      bespokePct: c.bespokePct,
    })),
    dsoHistory,
    okrs,
    computedMetrics: {
      atRiskRevenue: ar,
      top5Concentration: conc.slice(0, 5),
      unbilledTotal: ub.total,
      marginGap: mg.map((r) => ({
        customer: r.customer,
        plannedMarginPct: Math.round(r.plannedMargin * 100),
        actualMarginPct: Math.round(r.actualMargin * 100),
        gapPts: Math.round(r.gap * 100),
        bespokePct: r.bespokePct,
      })),
      portfolioSummary: stats,
    },
  };
}

export default function useAgentRead() {
  const [status, setStatus] = useState('thinking');
  const [read, setRead] = useState(null);
  const didFetch = useRef(false);

  useEffect(() => {
    if (didFetch.current) return;
    didFetch.current = true;

    const startMs = Date.now();

    async function run() {
      // Check localStorage cache
      try {
        const cached = localStorage.getItem(CACHE_KEY);
        if (cached) {
          const parsed = JSON.parse(cached);
          if (parsed?.recommendations?.length) {
            const elapsed = Date.now() - startMs;
            const wait = Math.max(0, MIN_THINKING_MS - elapsed);
            await new Promise((r) => setTimeout(r, wait));
            setRead(parsed);
            setStatus('cached');
            return;
          }
        }
      } catch { /* ignore */ }

      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);

      try {
        const payload = buildPayload();
        const res = await fetch('/api/generate-read', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ payload }),
          signal: controller.signal,
        });
        clearTimeout(timer);
        const data = await res.json();

        if (data?.read?.recommendations?.length) {
          const elapsed = Date.now() - startMs;
          const wait = Math.max(0, MIN_THINKING_MS - elapsed);
          await new Promise((r) => setTimeout(r, wait));
          setRead(data.read);
          const src = data.source === 'live' ? 'live' : 'fallback';
          setStatus(src);
          if (data.source === 'live') {
            try { localStorage.setItem(CACHE_KEY, JSON.stringify(data.read)); } catch { /* ignore */ }
          }
        } else {
          throw new Error('Invalid response');
        }
      } catch (err) {
        clearTimeout(timer);
        console.warn('[useAgentRead] using baked fallback:', err.message);
        const elapsed = Date.now() - startMs;
        const wait = Math.max(0, MIN_THINKING_MS - elapsed);
        await new Promise((r) => setTimeout(r, wait));
        setRead(fallbackRead);
        setStatus('fallback');
      }
    }

    run();
  }, []);

  function clearCache() {
    try { localStorage.removeItem(CACHE_KEY); } catch { /* ignore */ }
  }

  return { read, status, clearCache };
}
