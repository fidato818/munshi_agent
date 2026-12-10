"use client";

import { motion } from "framer-motion";
import { Sunrise, Clock, PiggyBank, Check } from "lucide-react";
import { NightSummary } from "@/lib/types";

interface Props {
  summary: NightSummary;
  allApproved: boolean;
  onApproveAll: () => void;
  approvalsCount: number;
  totalPending: number;
}

export default function MorningSummary({ summary, allApproved, onApproveAll, approvalsCount, totalPending }: Props) {
  const remaining = totalPending - approvalsCount;
  const stats = [
    { label: "Autonomous actions", value: summary.autonomousActions, icon: Check, tone: "text-sage-300" },
    { label: "Approvals for you", value: totalPending, icon: Sunrise, tone: "text-alert-300" },
    { label: "Time saved", value: `${summary.hoursSaved} hrs`, icon: Clock, tone: "text-moon-300" },
    { label: "Money saved", value: `Rs ${summary.totalSavings.toLocaleString()}`, icon: PiggyBank, tone: "text-dawn-300" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-2xl border border-moon-500/25 bg-gradient-to-b from-night-800/80 to-night-900 p-5 shadow-2xl shadow-moon-500/10"
    >
      <div className="mb-4 flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-dawn-400 to-sage-400 shadow-lg">
          <Sunrise className="text-night-950" size={22} />
        </div>
        <div>
          <h3 className="font-display text-lg font-semibold">Good morning. Here's your night.</h3>
          <p className="text-xs text-slate-400">
            {summary.nightStart} → {summary.nightEnd} · {summary.autonomousActions} autonomous actions ·{" "}
            {remaining} approvals remaining
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-xl border border-night-700/70 bg-night-900/50 p-3">
            <div className="flex items-center gap-1.5 text-slate-400">
              <s.icon size={14} className={s.tone} />
              <span className="text-[11px]">{s.label}</span>
            </div>
            <div className={`mt-1 font-display text-xl font-bold ${s.tone}`}>{s.value}</div>
          </div>
        ))}
      </div>

      <button
        onClick={onApproveAll}
        disabled={allApproved}
        className={`mt-4 flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 font-display text-sm font-semibold transition-all ${
          allApproved
            ? "cursor-default bg-sage-400/20 text-sage-300"
            : "bg-gradient-to-r from-moon-500 to-sage-400 text-night-950 shadow-lg shadow-moon-500/25 hover:scale-[1.01]"
        }`}
      >
        {allApproved ? (
          <>
            <Check size={16} /> All {totalPending} decisions approved · 60 seconds · your day is free
          </>
        ) : (
          <>Approve all {remaining} decisions</>
        )}
      </button>
    </motion.div>
  );
}
