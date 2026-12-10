import { NextResponse } from "next/server";
import { nightEvents } from "@/lib/mock-data";

/**
 * Simulates one full night of agent activity.
 * The client (timelapse UI) asks for the event stream; each event carries its
 * night-time timestamp so the front-end can compress 8h → 30s at will.
 *
 * POST /api/simulate-night  → full ordered stream
 */
export async function POST() {
  const stream = nightEvents.map((e) => ({
    id: e.id,
    minute: e.minute,
    agent: e.agent,
    title: e.title,
    detail: e.detail,
    status: e.status,
    savings: e.savings ?? null,
    question: e.question ?? null,
    options: e.options ?? null,
    logLine: e.logLine,
  }));
  return NextResponse.json({
    ok: true,
    nightStart: "11:00 PM",
    nightEnd: "07:00 AM",
    compressToSeconds: 30,
    events: stream,
  });
}
