export type AgentName = "Scout" | "Finance" | "Comms" | "Task" | "Governance";

export type EventStatus = "autonomous" | "pending_approval" | "approved" | "rejected" | "info";

export interface NightEvent {
  id: string;
  /** Minutes from 11:00 PM (start of night). 0 = 11:00 PM, 480 = 7:00 AM. */
  minute: number;
  agent: AgentName;
  title: string;
  detail: string;
  status: EventStatus;
  /** For pending_approval events */
  savings?: number;
  /** Human-facing question shown on the approval card */
  question?: string;
  options?: { label: string; note?: string }[];
  logLine: string;
}

export interface ApprovalCard {
  eventId: string;
  question: string;
  detail: string;
  agent: AgentName;
  savings?: number;
  options: { label: string; note?: string }[];
}

export interface NightSummary {
  autonomousActions: number;
  approvalsPending: number;
  totalSavings: number;
  hoursSaved: number;
  nightStart: string;
  nightEnd: string;
}

export interface ScannedData {
  inbox: { id: string; from: string; subject: string; priority: "high" | "normal" | "low" }[];
  bills: { id: string; provider: string; amount: number; dueInDays: number; autopay: boolean }[];
  calendar: { id: string; day: string; time: string; title: string; conflict?: string }[];
  subscriptions: { id: string; name: string; monthly: number; duplicateOf?: string }[];
}
