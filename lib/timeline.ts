import { nightEvents, morningSummary } from "./mock-data";
import { NightEvent, NightSummary } from "./types";

/**
 * Time compression: 8 real hours (480 minutes) → ~30 seconds of wall clock.
 * The demo plays events in "night time" at NIGHT_MINUTES_PER_SECOND.
 */
export const NIGHT_MINUTES_PER_SECOND = 480 / 30; // 16 night-minutes per real second
export const NIGHT_TOTAL_MINUTES = 480; // 11:00 PM → 07:00 AM

/** minute 0 = 11:00 PM; returns "11:47 PM" style labels */
export function nightClockLabel(minute: number): string {
  const total = 23 * 60 + minute; // minutes from midnight
  const h24 = Math.floor((total % (24 * 60)) / 60);
  const mm = total % 60;
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  const suffix = h24 < 12 ? "AM" : "PM";
  return `${h12}:${String(mm).padStart(2, "0")} ${suffix}`;
}

export function eventsUpTo(minute: number): NightEvent[] {
  return nightEvents.filter((e) => e.minute <= minute);
}

export function nextEventAfter(minute: number): NightEvent | null {
  return nightEvents.find((e) => e.minute > minute) ?? null;
}

export function pendingApprovals(events: NightEvent[]): NightEvent[] {
  return events.filter((e) => e.status === "pending_approval");
}

export function computeSummary(events: NightEvent[]): NightSummary {
  const pending = events.filter((e) => e.status === "pending_approval").length;
  return {
    autonomousActions: morningSummary.autonomousActions,
    approvalsPending: pending,
    totalSavings: morningSummary.totalSavings,
    hoursSaved: morningSummary.hoursSaved,
    nightStart: morningSummary.nightStart,
    nightEnd: morningSummary.nightEnd,
  };
}
