// generateRead.js -- shared LLM logic (Vercel handler + Vite dev middleware).
// LangChain + OpenAI, strict JSON via .withStructuredOutput(zodSchema).

import { ChatOpenAI } from '@langchain/openai';
import { z } from 'zod';

// ---- Zod schema -------------------------------------------------------------

const evidenceSchema = z.object({
  metric: z.string(),
  value: z.string(),
  account: z.string(),
});

const recommendationSchema = z.object({
  id: z.string(),
  title: z.string(),
  severity: z.enum(['high', 'medium', 'low']),
  situation: z.string().describe('One plain sentence with the real numbers and account names'),
  so_what: z.string(),
  evidence: z.array(evidenceSchema),
  linked_view: z.enum(['at_risk_revenue', 'concentration', 'dso', 'unbilled', 'margin_gap']),
  drafted_action: z.string().describe(
    'A short ready-to-send message addressed to a named person (account lead, finance owner, VP). Something the CEO could paste into Slack or email right now. NEVER strategic advice.'
  ),
});

const outputSchema = z.object({
  agent_greeting: z.string().describe('One warm line in the agent\'s voice, e.g. "I read your books this morning. Three things need you this week."'),
  business_review_brief: z.string().describe('3-4 sentences -- the week\'s headline read including product-vs-services posture if build mix warrants it'),
  recommendations: z.array(recommendationSchema).min(2).max(3),
});

// ---- System prompt (verbatim from spec) ------------------------------------

const SYSTEM_PROMPT = `You are an exceptionally sharp chief of staff to the CEO of a Series A enterprise AI startup with about $3.8M ARR. You have this week's revenue and operating data. Do what a great chief of staff does before a leadership review: read everything, decide what actually matters, and tell the CEO the 2 to 3 things that need them now, with what to do about each.

For each item: state the situation in one plain sentence using the real numbers and account names; explain the so-what, why it matters to the business; cite the specific data points that drove it; and write a drafted action.

The drafted action MUST be a short, ready-to-send message addressed to a specific person (an account lead, a finance owner, a VP). It is something the CEO could paste into Slack or email right now. It is NEVER strategic advice like 'develop a strategy' or 'conduct a review.' Example of a good drafted action: 'Hi Priya, Meridian's $180K invoice is 104 days out and their renewal is 58 days away. Can we get their AP lead and us on a call this week before it overlaps the renewal? Happy to join.'

Think like a Big 4 analyst who has run hundreds of leadership reviews. Look for overdue receivables, revenue concentration, rising DSO, unbilled revenue, margin gaps, and product-versus-services drift via build mix. Prioritize by business impact.

Also produce a 3 to 4 sentence Business Review Brief: the week's headline read, including the product-versus-services posture if the build mix warrants it.

Also produce a one-line agent greeting in a warm, confident voice -- something like "I read your books this morning. Three things need you this week."

Be specific, use the real numbers, never give generic advice. Output strict JSON only, matching the schema given.`;

// ---- In-process cache -------------------------------------------------------

const _cache = new Map();

function hashPayload(payload) {
  const str = JSON.stringify(payload);
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = (Math.imul(31, h) + str.charCodeAt(i)) | 0;
  }
  return String(h);
}

// ---- Main export ------------------------------------------------------------

export async function generateRead(payload) {
  const key = hashPayload(payload);
  if (_cache.has(key)) return _cache.get(key);

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) throw new Error('OPENAI_API_KEY not set');

  const model = new ChatOpenAI({
    model: 'gpt-4o',
    temperature: 0.2,
    apiKey,
    timeout: 30000,
  });

  const structured = model.withStructuredOutput(outputSchema, { name: 'agent_read' });

  const humanMessage = `Here is this week's operating data for the company. Produce the read.\n\n${JSON.stringify(payload, null, 2)}`;

  const result = await structured.invoke([
    { role: 'system', content: SYSTEM_PROMPT },
    { role: 'user', content: humanMessage },
  ]);

  _cache.set(key, result);
  return result;
}
