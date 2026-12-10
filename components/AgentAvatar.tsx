"use client";

import { AgentName } from "@/lib/types";
import { AGENTS } from "@/lib/agents-data";
import { Radar, Calculator, MessageSquare, ListChecks, ShieldCheck } from "lucide-react";

export { AGENTS };

const CONFIG: Record<AgentName, { color: string; bg: string; Icon: typeof Radar; role: string }> = {
  Scout: { color: "text-moon-300", bg: "bg-moon-500/15 border-moon-500/30", Icon: Radar, role: "triage" },
  Finance: { color: "text-sage-300", bg: "bg-sage-400/15 border-sage-400/30", Icon: Calculator, role: "money" },
  Comms: { color: "text-dawn-300", bg: "bg-dawn-400/15 border-dawn-400/30", Icon: MessageSquare, role: "words" },
  Task: { color: "text-moon-400", bg: "bg-night-700 border-night-600", Icon: ListChecks, role: "steps" },
  Governance: { color: "text-alert-300", bg: "bg-alert-400/15 border-alert-400/30", Icon: ShieldCheck, role: "guardrails" },
};

export function AgentAvatar({ agent, size = 36 }: { agent: AgentName; size?: number }) {
  const c = CONFIG[agent];
  const Icon = c.Icon;
  return (
    <div
      className={`flex shrink-0 items-center justify-center rounded-full border ${c.bg} ${c.color}`}
      style={{ width: size, height: size }}
      title={`${agent} Agent — ${c.role}`}
    >
      <Icon size={size * 0.42} />
    </div>
  );
}

