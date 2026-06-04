# Pulse — Build Brief (context for Claude Code)

## What this is
A polished web demo of an AI "operating-rhythm" agent for a startup CEO. It takes raw revenue/operating inputs and produces a CEO-ready business-review pulse: what's healthy, what's at risk, and what to do about it, with chase actions tied to company goals (OKRs).

It is a portfolio + application artifact aimed at Lyzr (a Series A enterprise AI startup). It must look polished and run reliably as a live demo. It doubles as:
1. Proof of a full design -> build -> market loop (for a Product Engineer style role).
2. A direct answer to the CEO's stated wish to automate the company's "operating rhythm" grunt work.

## Who built it / the angle (important for tone)
Built by someone with Big 4 consulting experience in enterprise revenue reporting. The views must reflect real business-review decision logic, not generic charts. The differentiator is judgment: every view carries a plain-language "so what" interpretation, the kind a seasoned analyst writes for an executive. A CEO should look at this and recognize the views that actually run a real business review, scaled down to a startup.

## Core concept
Input: a lightweight data dump of customers, invoices, billing, margins, and a few OKRs.
Output: a synthesized business-review pulse with at-risk flags and drafted chase actions.

## The five metric views (each needs a "so what" narrative line)
1. **At-Risk Revenue (AR180-style):** open invoices overdue past a threshold (use 90 days at startup scale). Show customer, amount, days outstanding. So-what: which money is stuck and who to chase.
2. **Concentration Risk (Pareto / 80-20):** top accounts as a percentage of total ARR, with a dependency flag. So-what: "these N accounts are X% of revenue; if they churn we lose X%."
3. **Cash Timing (DSO trend):** average Days Sales Outstanding over time. So-what: "DSO moved from 45 to 72 days; cash collection is lagging revenue by ~X weeks." Ties to runway.
4. **Unbilled Revenue:** earned but not yet invoiced, by account. So-what: "raise invoice for X" — cash hiding in plain sight.
5. **Margin Gap:** engagements where actual margin is below planned. So-what: a negative gap means a deployment is at risk and may threaten renewal.

## The three agent outputs
1. **Revenue Health Summary:** the five views above, on one clean screen.
2. **At-Risk Flags:** each flagged item tied to the OKR it threatens (e.g., "ARR key result at risk because top renewal is stalling").
3. **Chase Actions:** a drafted Slack/email message per at-risk item, specific to the situation and written to "chase without making it weird."
4. **Auto-generated Business Review Brief:** a short synthesized narrative — here are the 3 things, here's the so-what, here's what to decide. This is the meeting-prep output.

## Sample data (the demo must ship with this, pre-loaded)
Build a realistic "Try with Sample Data" set for a fictional Series A enterprise AI company:
- 8-12 customers, each with: name, ARR, invoice amount(s), invoice date(s), days outstanding, unbilled amount, project planned margin %, project actual margin %.
- Make 2-3 customers dominate ARR (so Pareto shows real concentration).
- Make 1-2 invoices overdue past 90 days (so At-Risk Revenue lights up).
- Make DSO trend upward over the last few periods.
- 3-4 OKRs with current status (on track / at risk / off track), each linkable to a metric.

## The AI / agent element
- The synthesis narratives and chase-message drafting are where the "agent" lives.
- Build the demo path with the narratives PRE-GENERATED for the sample data (reliable, never fails in front of the CEO). This mirrors a proven approach: a hardcoded demo mode so the live model never breaks the pitch.
- Optionally add a "paste your own data" path that calls an LLM (via a Vercel serverless function so the API key stays off the client) to generate the narratives live. Build this second, only if time allows.

## Tech stack and hosting
- Host on Vercel. Use React (Vite) or Next.js with static export. Client-side only; no database, no persistent backend.
- Charts: recharts (or similar lightweight lib).
- If adding live AI: a single Vercel serverless function, key in env vars, never in client code.

## Design bar
- Executive-credible, clean, calm. It should look like something a CEO would actually open, not a hackathon UI.
- The "so what" narrative beside every view is non-negotiable; it is the whole point.
- One toggle/button: "Try with Sample Data." Lands instantly populated.

## About layer (same page, bottom section or a tab)
- Short hero/about: "I build applied AI things at the layer where model capabilities turn into something people can see, use, and trust." Plus the deliberate ent-finance + patent-law background and the "figuring out what to build and building it are the same job" line.
- 2-3 projects: SEC compliance interpreter (validated against Deloitte and KPMG at 97% coverage), ProcessGhost (six-agent pipeline built on Lyzr's Architect), and this Pulse demo.
- Contact: email + LinkedIn.

## Suggested build order
1. Scaffold the app + load the sample data structure.
2. Build the five metric views with charts and the "so what" lines.
3. Add the At-Risk Flags panel with OKR ties.
4. Add the Chase Actions (pre-written for sample data).
5. Add the Business Review Brief (synthesized narrative).
6. Add the About layer.
7. Polish design, then deploy to Vercel.

## One line to keep in view while building
These are the views a CEO recognizes as the ones that run the real review, scaled to a startup, with the agent doing the synthesis and the chase.
