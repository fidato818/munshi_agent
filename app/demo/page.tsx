"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Moon,
  Play,
  Pause,
  RotateCcw,
  Zap,
  Check,
  Sparkles,
  Cpu,
  BrainCircuit,
} from "lucide-react";
import {
  eventsUpTo,
  computeSummary,
  nightClockLabel,
  NIGHT_TOTAL_MINUTES,
  NIGHT_MINUTES_PER_SECOND,
  nextEventAfter,
} from "@/lib/timeline";
import { nightEvents } from "@/lib/mock-data";
import { AgentOutput, agentCall } from "@/lib/agents";
import { NightEvent } from "@/lib/types";
import { AgentAvatar, AGENTS } from "@/components/AgentAvatar";
import AgentConsole from "@/components/AgentConsole";
import MorningSummary from "@/components/MorningSummary";

type Phase = "idle" | "night" | "morning";

const TASK_KEY: Record<string, string> = {
  "ev-1": "bill-kelectric",
  "ev-3": "internet-plan",
  "ev-4": "ceo-meeting",
  "ev-5": "tax-return",
  "ev-7": "flight-hold",
  "ev-8": "night-audit",
};

export default function LiveDemoPage() {
  const [phase, setPhase] = useState<Phase>("idle");
  const [minute, setMinute] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [approvals, setApprovals] = useState<Record<string, string>>({});
  const [liveOutput, setLiveOutput] = useState<{ event: NightEvent; out: AgentOutput } | null>(null);
  const [generating, setGenerating] = useState(false);
  const rafRef = useRef<number | null>(null);
  const lastTsRef = useRef(0);

  // The night plays: advance "night minutes" at 16 min/sec (8h → 30s)
  useEffect(() => {
    if (!playing) return;
    const tick = (ts: number) => {
      if (lastTsRef.current === 0) lastTsRef.current = ts;
      const dt = (ts - lastTsRef.current) / 1000;
      lastTsRef.current = ts;
      setMinute((m) => {
        const next = Math.min(NIGHT_TOTAL_MINUTES, m + dt * NIGHT_MINUTES_PER_SECOND * speed);
        if (next >= NIGHT_TOTAL_MINUTES) {
          setPlaying(false);
          setPhase("morning");
        }
        return next;
      });
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      lastTsRef.current = 0;
    };
  }, [playing, speed]);

  const startNight = () => {
    setMinute(0);
    setApprovals({});
    setLiveOutput(null);
    setPhase("night");
    setPlaying(true);
  };

  const reset = () => {
    setPhase("idle");
    setPlaying(false);
    setMinute(0);
    setApprovals({});
    setLiveOutput(null);
  };

  const approve = useCallback((eventId: string, label: string) => {
    setApprovals((a) => ({ ...a, [eventId]: label }));
  }, []);

  const approveAll = () => {
    const next = { ...approvals };
    for (const e of nightEvents) if (e.status === "pending_approval" && !next[e.id]) next[e.id] = "Approved";
    setApprovals(next);
  };

  const regenerate = async (event: NightEvent) => {
    if (generating) return;
    setGenerating(true);
    const key = TASK_KEY[event.id] ?? "";
    const out = await agentCall(
      event.agent,
      event.title,
      `Event: ${event.title}. ${event.detail}. User context: Pakistani professional, Lahore, DevFest demo.`
    );
    void key;
    setLiveOutput({ event, out });
    setGenerating(false);
  };

  const events = eventsUpTo(minute);
  const summary = computeSummary(events);
  const allApproved = Object.keys(approvals).length >=
    nightEvents.filter((e) => e.status === "pending_approval").length;
  const nextEv = nextEventAfter(minute);
  const progressPct = (minute / NIGHT_TOTAL_MINUTES) * 100;
  const isMorning = phase === "morning";

  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      {/* Header */}
      <div className="mb-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-moon-500 to-sage-400 shadow-xl shadow-moon-500/30 drift"
        >
          <Moon className="text-night-950" size={26} />
        </motion.div>
        <h1 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
          {isMorning ? "You woke up to a finished night." : "The 11 PM to 7 AM run"}
        </h1>
        <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-slate-400">
          You went to bed. Five agents ran your life overnight — paying what's safe, drafting what's
          reversible, and parking only the irreversible decisions for your one-tap approval. Press
          play. The night compresses from <span className="text-moon-300">8 hours to 30 seconds</span>.
        </p>
      </div>

      <div className="grid gap-5 lg:grid-cols-5">
        {/* Left: the phone + timeline */}
        <div className="lg:col-span-3">
          <div className="relative overflow-hidden rounded-2xl border border-night-700/70 bg-night-900/70 shadow-2xl">
            {/* Sky gradient shifts as the night progresses */}
            <div
              className="absolute inset-0 transition-opacity duration-1000"
              style={{
                background: isMorning
                  ? "linear-gradient(180deg, #1b2440 0%, #2a3558 40%, #b4530933 100%)"
                  : "linear-gradient(180deg, #070a14 0%, #0b0f1e 60%, #121a30 100%)",
                opacity: 1,
              }}
            />
            <div className="relative p-5">
              {/* Phone mock */}
              <div className="mx-auto mb-5 flex w-full max-w-[340px] items-center gap-4 rounded-3xl border border-night-600/60 bg-night-800/80 p-4 shadow-xl">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-moon-500 to-sage-400">
                  {isMorning ? <Sparkles className="text-night-950" size={28} /> : <Moon className="text-night-950" size={28} />}
                </div>
                <div className="min-w-0">
                  <div className="font-display text-base font-semibold">{isMorning ? "Morning digest ready" : "Munshi is working"}</div>
                  <div className="text-xs text-slate-400">
                    {isMorning
                      ? `${events.length} actions logged · ${allApproved ? "all approved" : "approvals open"}`
                      : "Autonomous overnight mode"}
                  </div>
                  <div className="mt-1 flex items-center gap-1.5 text-[11px] text-sage-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-sage-400 pulse-dot" />
                    5 agents online
                  </div>
                </div>
              </div>

              {/* Clock + controls */}
              <div className="mb-4 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-2xl font-bold tabular-nums text-moon-300">
                    {nightClockLabel(minute)}
                  </span>
                  <span className="rounded-full bg-night-800 px-2 py-0.5 text-[11px] text-slate-400">
                    {isMorning ? "Dawn" : "Overnight"}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setPlaying((p) => !p)}
                    disabled={phase === "idle" || isMorning}
                    className={`flex h-10 w-10 items-center justify-center rounded-xl transition-all ${
                      phase === "idle" || isMorning
                        ? "cursor-not-allowed bg-night-800 text-slate-600"
                        : "bg-gradient-to-r from-moon-500 to-sage-400 text-night-950 shadow-lg hover:scale-105"
                    }`}
                  >
                    {playing ? <Pause size={18} /> : <Play size={18} className="ml-0.5" />}
                  </button>
                  <button
                    onClick={reset}
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-night-600 bg-night-800 text-slate-300 transition-colors hover:bg-night-700"
                    title="Restart the night"
                  >
                    <RotateCcw size={16} />
                  </button>
                  <button
                    onClick={startNight}
                    className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-moon-500 to-sage-400 px-4 py-2.5 font-display text-sm font-semibold text-night-950 shadow-lg shadow-moon-500/25 transition-transform hover:scale-[1.03]"
                  >
                    <Zap size={15} /> Activate Munshi
                  </button>
                </div>
              </div>

              {/* Timelapse slider */}
              <div className="mb-5">
                <input
                  type="range"
                  min={0}
                  max={NIGHT_TOTAL_MINUTES}
                  step={1}
                  value={minute}
                  onChange={(e) => {
                    const v = Number(e.target.value);
                    setMinute(v);
                    if (v > 0 && phase === "idle") setPhase("night");
                    if (v >= NIGHT_TOTAL_MINUTES) setPhase("morning");
                  }}
                  className="timelapse"
                />
                <div className="mt-2 flex justify-between text-[11px] text-slate-500">
                  <span>11:00 PM</span>
                  <span className={isMorning ? "font-semibold text-dawn-300" : ""}>drag to scrub the night</span>
                  <span>07:00 AM</span>
                </div>
                <div className="mt-2 flex items-center gap-2 text-[11px] text-slate-500">
                  <span>Playback speed</span>
                  {[0.5, 1, 2].map((s) => (
                    <button
                      key={s}
                      onClick={() => setSpeed(s)}
                      className={`rounded-md px-2 py-0.5 transition-colors ${
                        speed === s ? "bg-moon-500/25 text-moon-300" : "text-slate-500 hover:text-slate-300"
                      }`}
                    >
                      {s}×
                    </button>
                  ))}
                  {isMorning ? null : nextEv ? (
                    <span className="ml-auto text-slate-500">next: {nextEv.title} · {nightClockLabel(nextEv.minute)}</span>
                  ) : null}
                </div>
              </div>

              {/* Event feed */}
              <div className="space-y-2.5">
                {events.map((e) => (
                  <EventCard
                    key={e.id}
                    event={e}
                    approval={approvals[e.id]}
                    isLast={e.id === events[events.length - 1]?.id}
                    liveOutput={liveOutput}
                    generating={generating}
                    onRegenerate={() => regenerate(e)}
                  />
                ))}
                {events.length === 0 && (
                  <div className="rounded-xl border border-dashed border-night-600 p-8 text-center text-sm text-slate-500">
                    Press <span className="font-semibold text-moon-300">Activate Munshi</span> to start
                    the night — or drag the slider to scrub through it.
                  </div>
                )}
              </div>

              {isMorning && (
                <div className="mt-5">
                  <MorningSummary
                    summary={summary}
                    allApproved={allApproved}
                    onApproveAll={approveAll}
                    approvalsCount={Object.keys(approvals).length}
                    totalPending={nightEvents.filter((e) => e.status === "pending_approval").length}
                  />
                </div>
              )}
            </div>
          </div>

          {/* Agents strip */}
          <div className="mt-5 grid grid-cols-5 gap-2">
            {AGENTS.map((a) => (
              <div key={a.name} className="rounded-xl border border-night-700/60 bg-night-900/50 p-2.5 text-center" title={a.blurb}>
                <div className="flex justify-center">
                  <AgentAvatar agent={a.name} size={30} />
                </div>
                <div className="mt-1.5 text-[11px] font-semibold text-slate-300">{a.name}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: console */}
        <div className="lg:col-span-2">
          <div className="h-full rounded-2xl border border-night-700/70 bg-night-900/60 p-4">
            <AgentConsole
              events={events}
              currentMinute={minute}
              approvals={approvals}
              onApprove={approve}
            />
          </div>
        </div>
      </div>

      {/* Real-AI note */}
      <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-center text-xs text-slate-500">
        <span className="flex items-center gap-1.5">
          <Cpu size={13} className="text-moon-400" />
          Agent reasoning runs on Gemini 2.0 Flash when a key is present
        </span>
        <span className="flex items-center gap-1.5">
          <BrainCircuit size={13} className="text-sage-300" />
          No key? Canned professional reasoning — the demo never breaks
        </span>
      </div>
    </div>
  );
}

function EventCard({
  event,
  approval,
  isLast,
  liveOutput,
  generating,
  onRegenerate,
}: {
  event: NightEvent;
  approval?: string;
  isLast: boolean;
  liveOutput: { event: NightEvent; out: AgentOutput } | null;
  generating: boolean;
  onRegenerate: () => void;
}) {
  const isApprovalEvent = event.status === "pending_approval";
  const showLive = liveOutput && liveOutput.event.id === event.id;
  const tone = approval
    ? "border-sage-400/40"
    : isApprovalEvent
      ? "border-alert-400/30"
      : event.status === "info"
        ? "border-night-600"
        : "border-sage-400/25";

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className={`relative rounded-xl border ${tone} bg-night-800/60 p-4`}
    >
      <div className="flex items-start gap-3">
        <AgentAvatar agent={event.agent} size={36} />
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <h4 className="text-sm font-semibold text-slate-100">{event.title}</h4>
            <span className="shrink-0 font-mono text-[11px] text-moon-400">{nightClockLabel(event.minute)}</span>
          </div>
          <p className="mt-1 text-xs leading-relaxed text-slate-400">{event.detail}</p>

          {event.status === "autonomous" && (
            <div className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-sage-400/12 px-2.5 py-1 text-[11px] font-semibold text-sage-300">
              <Check size={12} /> Done autonomously
            </div>
          )}
          {approval && (
            <div className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-sage-400/12 px-2.5 py-1 text-[11px] font-semibold text-sage-300">
              <Check size={12} /> You chose: {approval}
            </div>
          )}

          {/* Live AI regeneration */}
          {(isApprovalEvent && !approval || event.status === "info") && (
            <div className="mt-2">
              <button
                onClick={onRegenerate}
                disabled={generating}
                className="flex items-center gap-1.5 rounded-lg border border-moon-500/30 bg-moon-500/10 px-2.5 py-1 text-[11px] font-medium text-moon-300 transition-colors hover:bg-moon-500/20 disabled:opacity-50"
              >
                <Sparkles size={11} />
                {generating && showLive ? "Thinking…" : showLive ? "Re-run this reasoning" : "Why? Ask the agent"}
              </button>
              <AnimatePresence>
                {showLive && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="mt-2 overflow-hidden rounded-lg border border-moon-500/20 bg-night-900/70 p-3"
                  >
                    <p className="text-xs leading-relaxed text-slate-300">{liveOutput?.out.text}</p>
                    <div className="mt-2 flex items-center justify-between text-[10px] text-slate-500">
                      <span>
                        {liveOutput?.out.source === "gemini"
                          ? "● Live Gemini response"
                          : "● Canned fallback (no key set)"}
                      </span>
                      <span>{(liveOutput?.out.latencyMs ?? 0) + 0}ms</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
