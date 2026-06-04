// narratives.js -- static so-what lines for each flows chart.
// These back the "See the flows" tab. The LLM generates the live read;
// these are the human-readable labels for the supporting data views.

export const soWhat = {
  atRisk:
    'Three invoices totalling $335K are outstanding -- Meridian at $180K and 104 days is the critical one, with a renewal 58 days out. Caregrid at $95K is the next watch item.',
  concentration:
    'Meridian and Atlas together are 50% of ARR. Meridian alone is 29%. Any slip in that renewal does not just affect one account -- it reshapes the quarter.',
  dso:
    'DSO moved from 54 to 71 days over the last four months. Cash is trailing revenue by about 2.5 weeks and widening. The collections backlog is the primary driver.',
  unbilled:
    '$230K is earned and un-invoiced: $140K at Lindqvist & Crane and $90K at Helios. Raising these bills this week is the fastest cash action available.',
  marginGap:
    'Helios Operations is the outlier: 48% actual against a 65% plan, driven by a 72% bespoke build ratio. Platform-first accounts (Atlas, Paywave, Forge) are holding plan. The pattern is clear -- bespoke-heavy engagements pull margin and pull the platform-revenue OKR.',
};

export const buildMixInsight =
  'Portfolio platform-revenue share is ~63%, below the 65% OKR. Helios alone -- at 72% bespoke -- is the primary drag. Every renewal of a bespoke-heavy account at current scope moves the mix further from product and closer to services.';
