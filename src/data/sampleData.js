// Lyzr-shaped Series-A dataset. Total ARR ~$3.81M vs $5M goal.
// Shape: { name, type, arr, openInvoice: {amount, daysOverdue}|null,
//          unbilled, plannedMargin, actualMargin, bespokePct }
// plannedMargin / actualMargin are 0-1 decimals. null margin = pilot (Northwind).

export const REF_DATE = new Date('2026-06-04');

export const customers = [
  {
    id: 'C001',
    name: 'Meridian Trust Bank',
    type: 'Bank -- platform + compliance agents',
    arr: 1100000,
    openInvoice: { amount: 180000, daysOverdue: 104 },
    unbilled: 0,
    plannedMargin: 0.70,
    actualMargin: 0.61,
    bespokePct: 45,
  },
  {
    id: 'C002',
    name: 'Atlas Mutual',
    type: 'Insurance -- platform-led',
    arr: 820000,
    openInvoice: null,
    unbilled: 0,
    plannedMargin: 0.74,
    actualMargin: 0.74,
    bespokePct: 20,
  },
  {
    id: 'C003',
    name: 'Helios Operations',
    type: 'BPO -- heavy custom builds',
    arr: 540000,
    openInvoice: null,
    unbilled: 90000,
    plannedMargin: 0.65,
    actualMargin: 0.48,
    bespokePct: 72,
  },
  {
    id: 'C004',
    name: 'Paywave',
    type: 'Fintech -- platform-led, growing',
    arr: 410000,
    openInvoice: null,
    unbilled: 0,
    plannedMargin: 0.78,
    actualMargin: 0.77,
    bespokePct: 15,
  },
  {
    id: 'C005',
    name: 'Lindqvist & Crane',
    type: 'Law firm -- platform + legal agents',
    arr: 360000,
    openInvoice: { amount: 60000, daysOverdue: 38 },
    unbilled: 140000,
    plannedMargin: 0.72,
    actualMargin: 0.70,
    bespokePct: 50,
  },
  {
    id: 'C006',
    name: 'Caregrid Health',
    type: 'Healthcare -- platform',
    arr: 300000,
    openInvoice: { amount: 95000, daysOverdue: 76 },
    unbilled: 0,
    plannedMargin: 0.73,
    actualMargin: 0.72,
    bespokePct: 25,
  },
  {
    id: 'C007',
    name: 'Forge Industrial',
    type: 'Manufacturing -- platform',
    arr: 220000,
    openInvoice: null,
    unbilled: 0,
    plannedMargin: 0.75,
    actualMargin: 0.75,
    bespokePct: 18,
  },
  {
    id: 'C008',
    name: 'Northwind Retail',
    type: 'Fortune-500 pilot -- strategic',
    arr: 60000,
    openInvoice: null,
    unbilled: 0,
    plannedMargin: null,
    actualMargin: null,
    bespokePct: 30,
  },
];

// DSO trend -- last 5 months (rising)
export const dsoHistory = [
  { period: 'Feb', dso: 54 },
  { period: 'Mar', dso: 58 },
  { period: 'Apr', dso: 63 },
  { period: 'May', dso: 67 },
  { period: 'Jun', dso: 71 },
];

// OKRs (4) -- all tied to real data signals
export const okrs = [
  {
    id: 'OKR1',
    objective: 'Reach $5M ARR',
    keyResult: 'At $3.81M -- $1.19M gap remaining',
    status: 'at-risk',
    linkedMetric: 'concentration',
  },
  {
    id: 'OKR2',
    objective: 'Sign 2 marquee finance / legal logos',
    keyResult: '1 in pilot (Northwind) -- need 1 more signed',
    status: 'at-risk',
    linkedMetric: 'concentration',
  },
  {
    id: 'OKR3',
    objective: 'Keep platform revenue >= 65% of total',
    keyResult: 'At ~63% and slipping -- Helios bespoke drift pulling it down',
    status: 'at-risk',
    linkedMetric: 'margin_gap',
  },
  {
    id: 'OKR4',
    objective: 'Net revenue retention >= 115%',
    keyResult: 'Meridian renewal in 58 days -- largest account, 29% of ARR',
    status: 'at-risk',
    linkedMetric: 'at_risk_revenue',
  },
];

export const ARR_GOAL = 5000000;
export const RENEWAL_DAYS_MERIDIAN = 58;
