import Link from "next/link";
import {
  Cpu,
  Shield,
  GitBranch,
  Server,
  Database,
  KeyRound,
  Cloud,
  Lock,
  ArrowRight,
} from "lucide-react";
import { AGENTS } from "@/lib/agents-data";
import { AgentAvatar } from "@/components/AgentAvatar";

export const metadata = {
  title: "Architecture — Munshi-Agent",
};

const agentRoles: Record<string, string> = {
  Scout: "Priority classification",
  Finance: "Cost-benefit analysis",
  Comms: "Reply generation",
  Task: "Step decomposition",
  Governance: "Risk assessment",
};

const pipeline = [
  {
    title: "1 · Sense",
    icon: Database,
    body: "Scout sweeps inbox, calendar, bills, subscriptions and price feeds. Every signal gets a priority score and an owning agent.",
  },
  {
    title: "2 · Reason",
    icon: Cpu,
    body: "Finance, Comms and Task run specialized Gemini 2.0 Flash calls — verification, drafting, decomposition — with the governance rules in-context.",
  },
  {
    title: "3 · Guard",
    icon: Shield,
    body: "Governance checks each proposed action against value caps, confidence floors and irreversibility. It routes autonomously or parks it for you.",
  },
  {
    title: "4 · Act",
    icon: Server,
    body: "Approved and autonomous actions execute through the tool layer (payments, drafts, holds). Every write lands on the audit trail.",
  },
  {
    title: "5 · Report",
    icon: GitBranch,
    body: "At 07:00 the digest is assembled: what ran, what's parked, what it saved — one screen, sixty seconds.",
  },
];

export default function ArchitecturePage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      <div className="mb-10 text-center">
        <h1 className="font-display text-3xl font-bold md:text-4xl">How Munshi is built</h1>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-slate-400">
          Five specialized Gemini agents, a governance layer that keeps autonomy honest, and a
          time-compressed demo stream. Production would deploy on Cloud Run behind Firebase auth;
          the agent logic is the same code either way.
        </p>
      </div>

      {/* Agent map */}
      <section className="mb-12">
        <h2 className="mb-5 text-center font-display text-xl font-semibold">The agent mesh</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {AGENTS.map((a) => (
            <div key={a.name} className="rounded-2xl border border-night-700/60 bg-night-900/50 p-4 text-center">
              <div className="flex justify-center">
                <AgentAvatar agent={a.name} size={46} />
              </div>
              <div className="mt-3 font-display text-sm font-bold">{a.name}</div>
              <div className="mt-1 rounded-full bg-moon-500/12 px-2.5 py-0.5 text-[11px] font-medium text-moon-300">
                {agentRoles[a.name]}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Pipeline */}
      <section className="mb-12">
        <h2 className="mb-6 text-center font-display text-xl font-semibold">One night, end to end</h2>
        <div className="grid gap-4 md:grid-cols-5">
          {pipeline.map((p, i) => (
            <div key={p.title} className="relative rounded-2xl border border-night-700/60 bg-night-900/50 p-5">
              {i < pipeline.length - 1 ? (
                <ArrowRight
                  size={16}
                  className="absolute -right-3 top-1/2 hidden text-moon-400 md:block"
                />
              ) : null}
              <p.icon size={20} className="text-moon-300" />
              <h3 className="mt-3 font-display text-sm font-bold">{p.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{p.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Governance */}
      <section className="mb-12">
        <div className="rounded-3xl border border-alert-400/25 bg-gradient-to-b from-night-800/70 to-night-900 p-8">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-alert-400/15">
              <Lock className="text-alert-300" size={20} />
            </div>
            <div>
              <h2 className="font-display text-lg font-semibold">The three governance rules</h2>
              <p className="text-xs text-slate-400">Autonomy is delegated, never reckless.</p>
            </div>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {[
              {
                rule: "Value threshold",
                detail: "Any autonomous action touching money over Rs 5,000 is parked for your approval, no exceptions.",
              },
              {
                rule: "Confidence threshold",
                detail: "If the model's own certainty drops below 85% on a decision, it escalates instead of guessing.",
              },
              {
                rule: "Category locks",
                detail: "Irreversible categories — tax filing, legal steps, external contracts — always require a human, at every value.",
              },
            ].map((r) => (
              <div key={r.rule} className="rounded-xl border border-night-700/60 bg-night-900/60 p-4">
                <div className="font-display text-sm font-bold text-alert-300">{r.rule}</div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{r.detail}</p>
              </div>
            ))}
          </div>
          <p className="mt-5 text-xs text-slate-500">
            Every action — autonomous or approved — writes a timestamped audit entry: who, what,
            why, which rule it cleared.
          </p>
        </div>
      </section>

      {/* Stack */}
      <section className="mb-12">
        <h2 className="mb-5 text-center font-display text-xl font-semibold">The stack, honestly labeled</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-night-700/60 bg-night-900/50 p-6">
            <div className="flex items-center gap-2">
              <KeyRound size={17} className="text-sage-300" />
              <h3 className="font-display text-sm font-bold">What's real</h3>
            </div>
            <ul className="mt-3 space-y-2 text-sm text-slate-400">
              <li>• All five agents — specialized Gemini 2.0 Flash calls, live at pitch time</li>
              <li>• Orchestration via function calling and rule-based routing</li>
              <li>• The time-compression engine, approval queue and audit trail — full product code</li>
              <li>• Deployment target: Cloud Run + Firebase auth for the approval UI</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-night-700/60 bg-night-900/50 p-6">
            <div className="flex items-center gap-2">
              <Cloud size={17} className="text-dawn-300" />
              <h3 className="font-display text-sm font-bold">What's simulated</h3>
            </div>
            <ul className="mt-3 space-y-2 text-sm text-slate-400">
              <li>• The overnight world: banks, telcos, email and booking rails are mock services</li>
              <li>• Restricted in a competition sandbox — the integration surface is defined, ready to wire</li>
              <li>• Nothing about the agentic decisions depends on the mock: swap the service layer, keep the brains</li>
            </ul>
          </div>
        </div>
      </section>

      <div className="text-center">
        <Link
          href="/demo"
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-moon-500 to-sage-400 px-5 py-3 font-display text-sm font-bold text-night-950 shadow-lg shadow-moon-500/25 transition-transform hover:scale-[1.03]"
        >
          See it run
          <ArrowRight size={15} />
        </Link>
      </div>
    </div>
  );
}
