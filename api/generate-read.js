// api/generate-read.js -- Vercel Node.js serverless function.
// POST /api/generate-read
// Body: { payload: { accounts, dsoHistory, okrs, summaryStats } }
// Returns: { source: 'live'|'fallback', read: AgentRead }
// API key is server-side only -- never exposed to the client.

import { generateRead } from './_lib/generateRead.js';
import fallbackRead from '../src/data/fallbackRead.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { payload } = req.body || {};

  if (!payload) {
    return res.status(400).json({ error: 'Missing payload' });
  }

  try {
    const read = await generateRead(payload);
    return res.status(200).json({ source: 'live', read });
  } catch (err) {
    console.error('[generate-read] LLM call failed, serving fallback:', err.message);
    return res.status(200).json({ source: 'fallback', read: fallbackRead });
  }
}
