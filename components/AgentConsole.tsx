"use client";

import { motion, AnimatePresence } from "framer-motion";
import { nightClockLabel } from "@/lib/timeline";
import { NightEvent } from "@/lib/types";
import { AgentAvatar } from "./AgentAvatar";

interface Props {
  events: NightEvent[];
  currentMinute: number;
  approvals: Record<string, string>;
  onApprove: (eventId: string, optionLabel: string) => void;
}

/**
 * The right-hand panel: a live agent log that grows as the night plays,
 * plus the approval queue that fills up for the irreversible decisions.
 */
export default function AgentConsole({ events, currentMinute, approvals, onApprove }: Props) {
  const pending = events.filter((e) => e.status === "pending_approval" && !approvals[e.id]);

  return (
    <div className="flex h-full flex-col gap-4">
      {/* Approval queue */}
      <div>
        <div className="mb-2 flex items-center justify-between">
          <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-alert-300">
            Needs your call
          </h3>
          <span className="rounded-full bg-alert-400/15 px-2.5 py-0.5 text-xs font-semibold text-alert-300">
            {pending.length} pending
          </span>
        </div>
        <div className="flex flex-col gap-2.5">
          <AnimatePresence>
            {pending.map((e, i) => (
              <motion.div
                key={e.id}
                initial={{ opacity: 0, y: 14, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: i * 0.05 }}
                className="rounded-xl border border-alert-400/25 bg-night-800/70 p-3.5 shadow-lg"
              >
                <div className="flex items-start gap-3">
                  <AgentAvatar agent={e.agent} size={34} />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="truncate text-sm font-semibold text-slate-100">{e.title}</p>
                      {e.savings ? (
                        <span className="shrink-0 rounded-full bg-sage-400/15 px-2 py-0.5 text-[11px] font-bold text-sage-300">
                          +Rs {e.savings.toLocaleString()}
                        </span>
                      ) : null}
                    </div>
                    <p className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-slate-400">{e.detail}</p>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {e.options?.map((opt) => (
                        <button
                          key={opt.label}
                          onClick={() => onApprove(e.id, opt.label)}
                          className="rounded-lg border border-moon-500/40 bg-moon-500/10 px-2.5 py-1.5 text-xs font-medium text-moon-300 transition-colors hover:bg-moon-500/25"
                          title={opt.note}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          {pending.length === 0 && (
            <div className="rounded-xl border border-dashed border-night-600 p-4 text-center text-xs text-slate-500">
              Nothing needs your call yet — the night is still running…
            </div>
          )}
        </div>
      </div>

      {/* Agent log */}
      <div className="min-h-0 flex-1">
        <h3 className="mb-2 font-display text-sm font-semibold uppercase tracking-wider text-slate-300">
          Agent log · {nightClockLabel(currentMinute)}
        </h3>
        <div className="log-scroll h-full max-h-[300px] space-y-2 overflow-y-auto rounded-xl border border-night-700/70 bg-night-900/60 p-3">
          <AnimatePresence initial={false}>
            {events.map((e, i) => (
              <motion.div
                key={e.id}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.35 }}
                className={`rounded-lg px-3 py-2 text-xs leading-relaxed ${
                  approvals[e.id]
                    ? "bg-sage-400/10 text-sage-300"
                    : e.status === "pending_approval"
                      ? "bg-alert-400/8 text-slate-300"
                      : "bg-night-800/60 text-slate-300"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] text-moon-400">{nightClockLabel(e.minute)}</span>
                  {approvals[e.id] ? <span className="text-[11px] font-semibold text-sage-300">✓ {approvals[e.id]}</span> : null}
                </div>
                <p className="mt-1">{e.logLine}</p>
                {i === events.length - 1 && e.status === "pending_approval" && !approvals[e.id] ? (
                  <p className="mt-1.5 text-[11px] italic text-slate-500">— {e.question}</p>
                ) : null}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
