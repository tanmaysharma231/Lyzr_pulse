# Pulse — Final Build Spec (supersedes earlier specs)

Build a sleek operational-agent web app called Pulse. It greets the user, hands them the few things that need the CEO this week, lets them peek at the data and flows behind each call, and ends with a short about section. Real LLM under the hood. Deploys to Vercel.

The feeling: a sleek operational agent that read your books this morning and is telling you what matters. Warm, alive, designed. "You've got the data, I've got the read." Not a dashboard, not a printed memo.

---

## 1. The aesthetic (commit fully, this is where past versions failed)

**Direction: a refined dark console.** Reference points: Linear, Vercel, Raycast. Sleek, premium, alive.

- **Background:** deep near-black with real depth. A faint radial glow behind the hero, a fine grain/noise texture, subtle. Never flat.
- **Surfaces:** cards are softly elevated dark panels with thin borders and a touch of inner glow. Slightly glassy. Consistent across the whole page.
- **Color, used with discipline:** ONE brand accent for the agent's presence and CTAs. Default to a warm amber-gold (gives the welcoming warmth). To switch to a cleaner mint/electric, change one CSS variable. The severity trio (red, amber, green) appears ONLY on signals. Color is scarce, so it carries meaning. One cohesive palette across the entire page, the about section included. It must never look like two different sites stitched together. That was the old "off color" problem.
- **Typography:** a characterful modern display for headlines (Clash Display, General Sans, or Cabinet Grotesk, never Inter or system fonts), a clean sans for body, and a monospace for every figure (Geist Mono or JetBrains Mono). The mono numbers give the instrument-console feel.
- **Depth and atmosphere:** gradients, soft glows behind key elements, fine borders, grain. This is what makes it sleek instead of generic.

**Motion: one orchestrated moment, then stillness.**
- On load, the agent "thinks" for under a second, then the read materializes with a fast staggered glow/fade, like it just finished reading the books.
- Subtle hover lift on cards. Smooth expand/collapse for the data behind each call.
- Nothing else animates.

**Critical UX rule on reveals:** the full page is present and scannable the instant it loads. The arrival animation is a sub-second flourish, NOT a gate. Never time-gate content and never use scroll-triggered reveals that hide content until the user reaches it. Depth is user-initiated only (expanders, tabs). Page dump for access, animation for soul, clicks for depth.

**The agent has a voice.** A small agent presence speaks, e.g. "I read your books this morning. Three things need you this week." This one touch turns it from a dashboard into an agent.

---

## 2. Page structure (top to bottom, all present on load)

1. **Greeting / hero.** The agent introduces itself and the offer, in its voice. Warm, confident, alive. Establishes the operational-agent frame. Company + week + a subtle live indicator.
2. **The read (the hero content).** The 2 to 3 insights the agent surfaced, as sleek cards in severity order. Each card: severity tag, the call (display headline), the situation in one line with the numbers, the so-what, a copyable drafted action (a sendable message), and an expandable "the data behind this" that reveals the evidence values plus one small refined chart.
3. **The flows.** The full metrics dashboard, framed as "what I read" / the agent's source, not a separate dump. Reached via a tab ("See the flows" / "All metrics"). Every chart carries a so-what line. This proves the read is grounded in real data.
4. **About.** Same aesthetic, brief and sleek. The positioning line, the Big 4 + patent-law background, the three projects (SEC Compliance Interpreter, ProcessGhost, Pulse), contact. Never a jarring flat block in a different color.

---

## 3. How it works (the flow)

1. A curated Lyzr-shaped dataset ships with the app (section 6).
2. On load, the app sends that data to an LLM via a Vercel serverless function. The function returns the read as strict JSON.
3. The UI renders judgment first: the read as hero, flows as the explorable source, depth behind user-initiated expanders.
4. Reliability: cache the result, and keep a baked fallback for the sample data so a slow or failed call never shows a broken screen. Show a brief "thinking" state while generating.

## 4. LLM integration
- Call the LLM (Anthropic or OpenAI) from a Vercel serverless function. API key in env vars, never client-side.
- Low temperature for consistency. Cache the response. Baked fallback JSON if the call fails.

### The agent system prompt (the runtime prompt the app sends the LLM)
"You are an exceptionally sharp chief of staff to the CEO of a Series A enterprise AI startup with about $3.8M ARR. You have this week's revenue and operating data. Do what a great chief of staff does before a leadership review: read everything, decide what actually matters, and tell the CEO the 2 to 3 things that need them now, with what to do about each.

For each item: state the situation in one plain sentence using the real numbers and account names; explain the so-what, why it matters to the business; cite the specific data points that drove it; and write a drafted action.

The drafted action MUST be a short, ready-to-send message addressed to a specific person (an account lead, a finance owner, a VP). It is something the CEO could paste into Slack or email right now. It is NEVER strategic advice like 'develop a strategy' or 'conduct a review.' Example of a good drafted action: 'Hi Priya, Meridian's $180K invoice is 104 days out and their renewal is 58 days away. Can we get their AP lead and us on a call this week before it overlaps the renewal? Happy to join.'

Think like a Big 4 analyst who has run hundreds of leadership reviews. Look for overdue receivables, revenue concentration, rising DSO, unbilled revenue, margin gaps, and product-versus-services drift via build mix. Prioritize by business impact.

Also produce a 3 to 4 sentence Business Review Brief: the week's headline read, including the product-versus-services posture if the build mix warrants it.

Be specific, use the real numbers, never give generic advice. Output strict JSON only, matching the schema given."

### Output JSON schema
```
{
  "agent_greeting": "string, one warm line in the agent's voice",
  "business_review_brief": "string, 3-4 sentences",
  "recommendations": [
    {
      "id": "string",
      "title": "string, the call",
      "severity": "high | medium | low",
      "situation": "string, one sentence with the numbers",
      "so_what": "string",
      "evidence": [ { "metric": "string", "value": "string", "account": "string" } ],
      "linked_view": "at_risk_revenue | concentration | dso | unbilled | margin_gap",
      "drafted_action": "string, a ready-to-send message to a named person"
    }
  ]
}
```

---

## 5. The flows / dashboard views (each with a so-what)
At-Risk Revenue (overdue receivables), Concentration Risk (top-account share of ARR), Cash Timing (DSO trend), Unbilled Revenue, Margin Gap. Carry build-mix as a per-account field that explains the margin gaps and feeds one strategic line in the Brief (product-versus-services drift). Charts minimal and monochrome with the accent for signal. These live in the flows tab only, never on the landing.

## 6. The Lyzr-shaped dataset (Series A scale, enterprise logos)
Total ARR ~$3.8M against a $5M goal.

| Account | Type | ARR | Open invoice / days overdue | Unbilled | Planned margin | Actual margin | Build-mix bespoke |
|---|---|---|---|---|---|---|---|
| Meridian Trust Bank | Bank, platform + compliance agents | $1.1M | $180K / 104 days | - | 70% | 61% | 45% |
| Atlas Mutual | Insurance, platform-led | $820K | current | - | 74% | 74% | 20% |
| Helios Operations | BPO, heavy custom builds | $540K | current | $90K | 65% | 48% | 72% |
| Paywave | Fintech, platform-led, growing | $410K | current | - | 78% | 77% | 15% |
| Lindqvist & Crane | Law firm, platform + legal agents | $360K | $60K / 38 days | $140K | 72% | 70% | 50% |
| Caregrid Health | Healthcare, platform | $300K | $95K / 76 days | - | 73% | 72% | 25% |
| Forge Industrial | Manufacturing, platform | $220K | current | - | 75% | 75% | 18% |
| Northwind Retail | Fortune-500 pilot, strategic | $60K | current | - | n/a | n/a | 30% |

- DSO trend: 54 to 71 days over the last quarter.
- Concentration: Meridian + Atlas are about half of ARR; Meridian alone ~29%.
- OKRs: reach $5M ARR (at $3.8M, at risk); sign 2 marquee finance/legal logos (1 in pilot); keep platform revenue at or above 65% of total (slipping due to Helios); net revenue retention at or above 115%.

## 7. The read the agent should produce (sanity-check output against this)
1. HIGH, Meridian Trust Bank: $180K invoice 104 days overdue while renewal is 58 days out, and the account is 29% of ARR. Biggest single risk. Drafted action: a message to the Meridian account lead to escalate collections and open the renewal now.
2. WATCH, Helios Operations: bespoke build is 72% and margin has fallen to 48% against a 65% plan, with $90K unbilled. Product-versus-services drift pulling platform revenue under the OKR. Drafted action: a message to the delivery owner to review scope, bill the milestone, and flag the productize decision.
3. CASH, DSO + unbilled: DSO up 54 to 71, cash lagging revenue ~2.5 weeks, and Lindqvist has $140K unbilled. Drafted action: a message to finance to raise the Lindqvist invoice and tighten collections.

---

## 8. Do / Don't
- Do commit fully to the dark console look. Half-committing reads as generic SaaS, which is what failed before.
- Do keep one cohesive palette across the entire page, about section included.
- Do set headlines in the display font and every figure in mono.
- Do make drafted actions sendable messages to named people, never advice.
- Do keep the dataset at Series-A scale with enterprise logos.
- Don't time-gate content or use scroll-triggered hide-until-reached reveals. Full page present on load.
- Don't put charts on the landing. Flows tab only.
- Don't use Inter, system fonts, purple gradients, rainbow charts, or a flat solid background.
- Don't put the API key in client code, and never let a failed call show a broken screen.