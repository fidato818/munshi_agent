import { NightEvent, ScannedData } from "./types";

/**
 * The overnight world Munshi wakes up into at 11:00 PM.
 * Everything below is deterministic mock data — the *reasoning*
 * (priorities, drafts, cost-benefit calls) is what the LLM layer
 * produces, so judges see real AI output where it matters.
 */
export const scannedData: ScannedData = {
  inbox: [
    { id: "mail-1", from: "ceo@falconworks.pk", subject: "Monday meeting — can we move it?", priority: "high" },
    { id: "mail-2", from: "billing@kelectric.com.pk", subject: "Reminder: your bill is due in 3 days", priority: "high" },
    { id: "mail-3", from: "no-reply@stormfiber.net", subject: "Your plan review — 12 months on", priority: "low" },
    { id: "mail-4", from: "team@falconworks.pk", subject: "FBR deadline reminder", priority: "normal" },
    { id: "mail-5", from: "personal", subject: "Flight search: Lahore → Karachi, saved", priority: "low" },
  ],
  bills: [
    { id: "bill-1", provider: "K-Electric", amount: 4200, dueInDays: 3, autopay: false },
    { id: "bill-2", provider: "WAPDA Water", amount: 1450, dueInDays: 9, autopay: true },
    { id: "bill-3", provider: "StormFiber Internet", amount: 3999, dueInDays: 21, autopay: true },
  ],
  calendar: [
    { id: "cal-1", day: "Mon", time: "09:30", title: "Board sync" },
    { id: "cal-2", day: "Mon", time: "09:30", title: "Client call (Acme)", conflict: "Board sync" },
    { id: "cal-3", day: "Mon", time: "14:00", title: "1:1 with Sam" },
    { id: "cal-4", day: "Tue", time: "10:00", title: "Design review" },
  ],
  subscriptions: [
    { id: "sub-1", name: "Canva Pro", monthly: 420 },
    { id: "sub-2", name: "Notion Plus", monthly: 380 },
    { id: "sub-3", name: "Figma (2 seats, 1 unused)", monthly: 1900 },
  ],
};

/** The canonical overnight event stream, minute offsets from 11:00 PM. */
export const nightEvents: NightEvent[] = [
  {
    id: "ev-0",
    minute: 0,
    agent: "Governance",
    title: "Night shift begins",
    detail:
      "Munshi activated. 5 agents online — Scout, Finance, Comms, Task, Governance. Scanning inbox (5 messages), calendar (4 events), bills (3), subscriptions (3). Autonomy window: 8 hours.",
    status: "info",
    logLine: "✅ Night shift started — 5 agents online, scanning 15 signals",
  },
  {
    id: "ev-1",
    minute: 47,
    agent: "Finance",
    title: "K-Electric bill due in 3 days",
    detail:
      "Scout flagged K-Electric (Rs 4,200) as due in 3 days, no autopay on file. Finance verified balance in linked account, confirmed amount matches last month's bill ±2%. Payment executed through the payment rail with receipt archived.",
    status: "autonomous",
    logLine: "✅ Bill paid — K-Electric — Rs 4,200 (receipt saved to /receipts/2026/12)",
  },
  {
    id: "ev-2",
    minute: 75,
    agent: "Scout",
    title: "Inbox triage complete",
    detail:
      "5 messages scanned. Priority ranked: (1) CEO — Monday meeting reschedule, (2) K-Electric — handled by Finance, (3) FBR deadline reminder — routed to Task, (4) StormFiber plan review — routed to Finance, (5) Flight price watch — armed for the morning.",
    status: "info",
    logLine: "✅ Inbox triaged — 5 messages ranked, 3 routed to agents",
  },
  {
    id: "ev-3",
    minute: 143,
    agent: "Finance",
    title: "Internet plan overpriced",
    detail:
      "StormFiber bill unchanged for 6 months: Rs 3,999. Finance compared the same speed tier across 3 providers — best alternative at Rs 3,199. Negotiation email drafted (switch-or-hold offer, Rs 800/month back, 12-month lock). Reversible, < Rs 5,000, but a contract change — routed to human approval per Governance rules.",
    status: "pending_approval",
    savings: 9600,
    question: "Send the negotiation email to StormFiber?",
    options: [
      { label: "Send it", note: "Saves Rs 800/mo — Rs 9,600/yr" },
      { label: "Draft only, I'll review wording", note: "Holds draft in your outbox" },
      { label: "Skip", note: "No change this cycle" },
    ],
    logLine: "⚠️ Needs approval — Switch internet plan (saves Rs 9,600/yr)",
  },
  {
    id: "ev-4",
    minute: 195,
    agent: "Comms",
    title: "CEO: reschedule Monday meeting",
    detail:
      "CEO asked to reschedule the Monday 09:30 meeting. Comms checked the calendar: 09:30 already holds the Board sync and the Acme client call. 3 conflict-free options generated: Mon 11:00, Tue 10:00 (after design review), Wed 09:00. Professional reply drafted, referencing the Acme call as the constraint. Awaiting approval — external sender.",
    status: "pending_approval",
    question: "Send the reply to the CEO?",
    options: [
      { label: "Send — offer Mon 11:00 + Tue 10:00 + Wed 09:00", note: "Recommended: covers all 3" },
      { label: "Send — hold Mon 11:00 only", note: "Simpler, one slot" },
      { label: "Edit before sending", note: "Opens the draft in your mail" },
    ],
    logLine: "⚠️ Needs approval — Reply to CEO re: Monday meeting (3 options)",
  },
  {
    id: "ev-5",
    minute: 255,
    agent: "Task",
    title: "FBR filing window opens in 2 weeks",
    detail:
      "Task agent broke the tax-prep multi-step task into 6 sub-steps: collect salary slips, investment proofs, medical receipts, last year's return, FBR registration check, pre-fill draft. All 6 data points gathered from connected sources. Return pre-filled and cross-checked against last year's (variance < 4%). Submission is irreversible — routed to approval.",
    status: "pending_approval",
    question: "Review and submit the pre-filled tax return?",
    options: [
      { label: "Review now, submit with my changes", note: "Opens pre-filled form" },
      { label: "Hold until Friday", note: "Auto-reminds at 9am" },
      { label: "Forward to my accountant", note: "Packs everything into one email" },
    ],
    logLine: "⚠️ Needs approval — Tax return pre-filled (6/6 docs, review + submit)",
  },
  {
    id: "ev-6",
    minute: 312,
    agent: "Scout",
    title: "Flight price watch triggered",
    detail:
      "You saved a Lahore→Karachi search last night. Scout watched prices for 7 hours: PK-305 dipped 6% to Rs 42,500 (was Rs 45,500). A 24-hour free-cancellation hold was placed autonomously — zero commitment, fully reversible.",
    status: "autonomous",
    logLine: "✅ Flight PK-305 held — Rs 42,500 (−Rs 3,000 vs. your save)",
  },
  {
    id: "ev-7",
    minute: 340,
    agent: "Comms",
    title: "Flight hold needs your call",
    detail:
      "The hold expires in 24 hours. Comms drafted a confirmation note for you to the agent and pre-attached the payment link. Booking is a payment action — human approval required.",
    status: "pending_approval",
    question: "Book the flight at the held price?",
    options: [
      { label: "Book it — Rs 42,500", note: "Frees up Rs 3,000 vs. yesterday" },
      { label: "Extend watch 48h more", note: "Keep watching, drop the hold" },
      { label: "Release the hold", note: "No booking this cycle" },
    ],
    logLine: "⚠️ Needs approval — Flight PK-305 held at Rs 42,500 (saves Rs 3,000)",
  },
  {
    id: "ev-8",
    minute: 420,
    agent: "Governance",
    title: "Night audit complete",
    detail:
      "Governance ran the end-of-night audit: 12 autonomous actions, 4 approvals pending, Rs 14,400 in captured savings. Every action has an audit trail entry (who-what-why-when). No rule breaches. Summary card queued for 07:00.",
    status: "info",
    logLine: "✅ Night audit passed — 12 actions, 4 approvals, 0 breaches",
  },
];

export const morningSummary = {
  autonomousActions: 12,
  approvalsPending: 4,
  totalSavings: 14400,
  hoursSaved: 6.5,
  nightStart: "11:00 PM",
  nightEnd: "07:00 AM",
};
