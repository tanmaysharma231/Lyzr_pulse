// fallbackRead.js -- baked agent output for the Lyzr-shaped dataset.
// Matches the new JSON schema (agent_greeting added).
// Used when the LLM call fails or OPENAI_API_KEY is not set.

const fallbackRead = {
  agent_greeting: 'I read your books this morning. Three things need you this week.',

  business_review_brief:
    'The Meridian situation is the week\'s single biggest risk: a $180K invoice 104 days overdue on an account that is 29% of ARR, with renewal coming in 58 days -- collections and renewal are now the same conversation. Underneath that, Helios Operations is drifting the business toward services: 72% bespoke build, margin at 48% against a 65% plan, and $90K sitting un-invoiced. Combined with DSO up to 71 days and $140K unbilled at Lindqvist, the cash picture is soft even as revenue looks healthy. The product-versus-services posture is the strategic thread connecting all three: more bespoke work means thinner margins, slower collections, and a platform-revenue OKR that is already slipping to 63%.',

  recommendations: [
    {
      id: 'R01',
      title: 'Meridian Trust Bank: $180K overdue, renewal in 58 days',
      severity: 'high',
      situation:
        'Meridian\'s $180K invoice is 104 days outstanding and their renewal is 58 days out -- the largest account at 29% of ARR is at risk on both fronts simultaneously.',
      so_what:
        'If collections and renewal are handled separately, you lose the leverage. Escalating now lets you tie resolution of the invoice to confirmation of renewal intent. Letting this drift another two weeks means going into the renewal conversation with an unresolved $180K dispute, which is the worst possible posture for an account this size.',
      evidence: [
        { metric: 'Invoice outstanding', value: '$180K', account: 'Meridian Trust Bank' },
        { metric: 'Days overdue', value: '104 days', account: 'Meridian Trust Bank' },
        { metric: 'Renewal in', value: '58 days', account: 'Meridian Trust Bank' },
        { metric: 'Share of total ARR', value: '29%', account: 'Meridian Trust Bank' },
        { metric: 'Margin vs plan', value: '61% actual vs 70% planned', account: 'Meridian Trust Bank' },
      ],
      linked_view: 'at_risk_revenue',
      drafted_action:
        'Hi Priya,\n\nMeridian\'s $180K invoice is now 104 days out and their renewal window opens in 58 days. I want to get ahead of this before the two conversations overlap.\n\nCan you set up a call with their CFO and AP lead this week -- ideally by Thursday? I will join. The goal is to confirm a payment plan on the invoice and get a clear signal on renewal intent in the same conversation.\n\nHappy to brief you beforehand if useful.',
    },
    {
      id: 'R02',
      title: 'Helios Operations: bespoke drift pulling margin and the platform OKR',
      severity: 'medium',
      situation:
        'Helios is running 72% bespoke build ratio with margin at 48% against a 65% plan, and $90K is sitting un-invoiced -- the bespoke-heavy work is both the margin problem and the platform-revenue OKR problem.',
      so_what:
        'This is not just a delivery issue -- it is a business-model signal. Helios is the primary reason platform-revenue share is at 63% and slipping below the 65% OKR. Every quarter this continues at current scope locks in below-plan margins and pulls engineering capacity off the platform. The renewal is the decision point: reprice toward platform modules or accept that the pattern continues.',
      evidence: [
        { metric: 'Bespoke build ratio', value: '72%', account: 'Helios Operations' },
        { metric: 'Actual vs planned margin', value: '48% vs 65% (-17pts)', account: 'Helios Operations' },
        { metric: 'Unbilled revenue', value: '$90K', account: 'Helios Operations' },
        { metric: 'Portfolio platform revenue', value: '63% (OKR target: 65%)', account: 'Portfolio' },
      ],
      linked_view: 'margin_gap',
      drafted_action:
        'Hi Marcus,\n\nI want to flag Helios before the next delivery review. Margin is at 48% against our 65% plan and the bespoke ratio has crept to 72% -- that gap is not closing on its own.\n\nTwo things for this week: first, can you raise the $90K milestone invoice today? Second, can you put together a one-pager on what a scope shift toward platform modules would look like for the renewal conversation? I want to go into that renewal with a concrete alternative to the current bespoke-heavy model.\n\nLet me know if you want to walk through it together.',
    },
    {
      id: 'R03',
      title: 'Cash timing: DSO at 71 days and $140K un-invoiced at Lindqvist',
      severity: 'low',
      situation:
        'DSO has risen from 54 to 71 days over four months, cash is trailing revenue by about 2.5 weeks, and Lindqvist & Crane has $140K earned but not yet invoiced.',
      so_what:
        'The DSO trend is the slow leak underneath the two bigger flags. Raising the Lindqvist invoice this week is the fastest cash action available -- it costs nothing and converts recognized revenue into a receivable immediately. Tightening collections on Caregrid ($95K, 76 days) stops the DSO trend from getting worse while the Meridian situation is being resolved.',
      evidence: [
        { metric: 'DSO (current)', value: '71 days', account: 'Portfolio' },
        { metric: 'DSO (February)', value: '54 days', account: 'Portfolio' },
        { metric: 'Unbilled -- raise now', value: '$140K', account: 'Lindqvist & Crane' },
        { metric: 'Open invoice (76 days)', value: '$95K', account: 'Caregrid Health' },
      ],
      linked_view: 'dso',
      drafted_action:
        'Hi Sasha,\n\nTwo cash items for this week.\n\nFirst: Lindqvist & Crane has $140K earned and un-invoiced. Can you raise that bill today?\n\nSecond: Caregrid\'s $95K invoice is 76 days out. Can you send a follow-up to their AP team and get a payment ETA by Friday? I want to know if we need to escalate before the Meridian collections call sets a precedent.\n\nThank you.',
    },
  ],
};

export default fallbackRead;
