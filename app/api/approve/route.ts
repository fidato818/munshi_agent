import { NextResponse } from "next/server";
import { nightEvents } from "@/lib/mock-data";

/**
 * Records a human approval decision for a pending event and returns the
 * updated summary. This is the human-in-the-loop handoff point.
 *
 * POST /api/approve  { "eventId": "ev-3", "choice": "Send it" }
 */
export async function POST(req: Request) {
  let body: { eventId?: string; choice?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid json" }, { status: 400 });
  }
  const { eventId, choice } = body;
  if (!eventId || !choice) {
    return NextResponse.json({ ok: false, error: "eventId and choice are required" }, { status: 400 });
  }
  const event = nightEvents.find((e) => e.id === eventId);
  if (!event || event.status !== "pending_approval") {
    return NextResponse.json({ ok: false, error: "event is not awaiting approval" }, { status: 404 });
  }
  // In a real backend this would persist to the audit trail + dispatch the action.
  return NextResponse.json({
    ok: true,
    eventId,
    decision: choice,
    loggedAt: new Date().toISOString(),
    note: "Decision written to the audit trail. Action will execute in the next safe window.",
  });
}
