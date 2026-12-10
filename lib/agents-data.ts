import { AgentName } from "./types";

/** Plain data — importable from server and client components alike. */
export const AGENTS: { name: AgentName; blurb: string }[] = [
  { name: "Scout", blurb: "Watches your inbox, calendar, bills and prices. Decides what matters right now." },
  { name: "Finance", blurb: "Verifies every rupee, finds the savings, runs the cost-benefit math." },
  { name: "Comms", blurb: "Writes the replies in your voice — drafts only, never sends without you." },
  { name: "Task", blurb: "Breaks multi-step jobs (tax prep, bookings) into tracked sub-steps." },
  { name: "Governance", blurb: "The guardrails: value caps, confidence floors, irreversible-action locks." },
];
