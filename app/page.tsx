"use client";

import Link from "next/link";
import {
  Moon,
  PlayCircle,
  Film,
  Network,
  Mic,
  Mail,
  Wallet,
  FileText,
  Plane,
  ShieldCheck,
  Zap,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import { AGENTS } from "@/lib/agents-data";
import { AgentAvatar } from "@/components/AgentAvatar";
import { motion } from "framer-motion";

const highlights = [
  {
    icon: Wallet,
    time: "11:47 PM",
    title: "K-Electric bill paid",
    body: "Due in 3 days, no autopay. Verified, paid, receipt archived — Rs 4,200.",
    tone: "done",
  },
  {
    icon: Zap,
    time: "1:23 AM",
    title: "Internet plan overpriced",
    body: "Same bill 6 months running. Drafted a switch-or-hold negotiation — Rs 9,600/yr back. Parked for you.",
    tone: "approval",
  },
  {
    icon: Mail,
    time: "3:15 AM",
    title: "CEO reschedule handled",
    body: "Found the calendar conflict, generated 3 clean slots, drafted the reply in your voice.",
    tone: "approval",
  },
  {
    icon: FileText,
    time: "5:30 AM",
    title: "Tax return pre-filled",
    body: "All 6 documents collected, cross-checked against last year (variance < 4%). Ready for your sign-off.",
    tone: "approval",
  },
  {
    icon: Plane,
    time: "6:45 AM",
    title: "Flight price watched",
    body: "Your saved search dipped 6%. Held PK-305 with free cancellation — your call whether to book.",
    tone: "approval",
  },
];

const roi = [
  { label: "Time saved per month", value: "6.5 hrs" },
  { label: "Money saved per month", value: "Rs 14,400" },
  { label: "Decisions on your plate", value: "4, not 12" },
  { label: "ROI on a Rs 500 plan", value: "77×" },
];

export default function Home() {
  return (
    <div className="relative">
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -top-32 left-1/2 h-[480px] w-[900px] -translate-x-1/2 rounded-full bg-moon-500/12 blur-3xl" />
        <div className="mx-auto max-w-6xl px-6 pb-16 pt-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-moon-500/30 bg-moon-500/10 px-4 py-1.5 text-xs font-medium text-moon-300">
              <Moon size={13} /> DevFest 2026 · The Agentic Era
            </span>
            <h1 className="mx-auto mt-6 max-w-3xl font-display text-4xl font-bold leading-[1.08] tracking-tight md:text-6xl">
              The first employee that{" "}
              <span className="bg-gradient-to-r from-moon-300 via-sage-300 to-dawn-300 bg-clip-text text-transparent">
                doesn't sleep
              </span>
              .
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-400 md:text-lg">
              While you sleep, <span className="font-semibold text-slate-200">Munshi-Agent</span> runs your
              life: pays what's safe, drafts what's reversible, watches the prices — and parks only the
              irreversible decisions for a 60-second morning approval.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/demo"
                className="group flex items-center gap-2 rounded-xl bg-gradient-to-r from-moon-500 to-sage-400 px-6 py-3.5 font-display text-sm font-bold text-night-950 shadow-xl shadow-moon-500/30 transition-transform hover:scale-[1.03]"
              >
                <PlayCircle size={18} /> Watch the Night
                <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/video"
                className="flex items-center gap-2 rounded-xl border border-night-600 bg-night-800 px-6 py-3.5 font-display text-sm font-semibold text-slate-200 transition-colors hover:bg-night-700"
              >
                <Film size={17} /> Demo Video
              </Link>
            </div>
            <p className="mt-4 text-xs text-slate-500">
              “Munshi-Agent — aap ka pehla employee jo aap ki tarah sochta hai.”
            </p>
          </motion.div>

          {/* Stats strip */}
          <div className="mx-auto mt-14 grid max-w-3xl grid-cols-2 gap-3 md:grid-cols-4">
            {roi.map((s) => (
              <div key={s.label} className="rounded-2xl border border-night-700/70 bg-night-900/60 p-4">
                <div className="font-display text-2xl font-bold text-moon-300">{s.value}</div>
                <div className="mt-1 text-xs text-slate-400">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* THE SHIFT */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-night-700/70 bg-night-900/50 p-7">
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">Assistants</div>
            <h3 className="mt-2 font-display text-xl font-semibold">They work with you</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              You prompt, they answer. The moment you stop typing, the work stops. Every task still
              needs your hand, your attention, your time.
            </p>
            <ul className="mt-4 space-y-2 text-sm text-slate-500">
              <li className="flex gap-2"><span>→</span> You ask, it answers</li>
              <li className="flex gap-2"><span>→</span> 50 unread emails still sit unread</li>
              <li className="flex gap-2"><span>→</span> Bills, taxes, follow-ups: still yours</li>
            </ul>
          </div>
          <div className="relative rounded-2xl border border-moon-500/30 bg-gradient-to-b from-night-800/80 to-night-900 p-7 shadow-xl shadow-moon-500/10">
            <div className="text-xs font-semibold uppercase tracking-wider text-moon-300">Munshi</div>
            <h3 className="mt-2 font-display text-xl font-semibold">It works without you</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              The shift from <em>assist</em> to <em>act</em>. Overnight, five agents do the work; in the
              morning you get 4 decisions and 6.5 hours back.
            </p>
            <ul className="mt-4 space-y-2 text-sm text-sage-300">
              <li className="flex items-center gap-2"><CheckCircle2 size={15} /> 12 tasks done while you slept</li>
              <li className="flex items-center gap-2"><CheckCircle2 size={15} /> Only the irreversible ones need you</li>
              <li className="flex items-center gap-2"><CheckCircle2 size={15} /> Every action on an audit trail</li>
            </ul>
          </div>
        </div>
      </section>

      {/* THE NIGHT, MOMENT BY MOMENT */}
      <section className="border-y border-night-700/50 bg-night-900/40">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <div className="mb-10 text-center">
            <h2 className="font-display text-3xl font-bold">One night, moment by moment</h2>
            <p className="mx-auto mt-2 max-w-xl text-sm text-slate-400">
              This is the exact run the live demo replays — compressed from 8 hours to 30 seconds,
              but every decision made in real overnight time.
            </p>
          </div>
          <div className="relative mx-auto max-w-3xl">
            <div className="absolute left-[27px] top-2 bottom-2 w-px bg-gradient-to-b from-moon-500/50 via-sage-400/40 to-dawn-400/50" />
            {highlights.map((h, i) => (
              <motion.div
                key={h.title}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: i * 0.05 }}
                className="relative mb-6 flex items-start gap-5"
              >
                <div
                  className={`z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border ${
                    h.tone === "done"
                      ? "border-sage-400/50 bg-sage-400/15 text-sage-300"
                      : "border-alert-400/50 bg-alert-400/15 text-alert-300"
                  }`}
                >
                  <h.icon size={16} />
                </div>
                <div className="flex-1 rounded-xl border border-night-700/60 bg-night-800/50 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-semibold">{h.title}</h3>
                    <span className="font-mono text-[11px] text-moon-400">{h.time}</span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">{h.body}</p>
                </div>
              </motion.div>
            ))}
            <div className="ml-[54px] mt-2 rounded-xl border border-dawn-400/30 bg-dawn-400/8 p-4 text-sm">
              <span className="font-display font-semibold text-dawn-300">07:00 AM —</span>{" "}
              <span className="text-slate-300">
                “8 hours. 12 autonomous actions. 4 approvals pending. Rs 14,400 saved.”
              </span>{" "}
              You approve all four in 60 seconds. Your day is free.
            </div>
          </div>
          <div className="mt-8 text-center">
            <Link
              href="/demo"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-moon-500 to-sage-400 px-5 py-3 font-display text-sm font-semibold text-night-950 shadow-lg shadow-moon-500/25 transition-transform hover:scale-[1.02]"
            >
              <Zap size={15} /> Run it live, right now
            </Link>
          </div>
        </div>
      </section>

      {/* AGENTS */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="mb-10 text-center">
          <h2 className="font-display text-3xl font-bold">Five agents. One night shift.</h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-slate-400">
            Specialized Gemini-powered agents, orchestrated with function calling, watched over by a
            governance layer that knows which actions can never run unsupervised.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {AGENTS.map((a) => (
            <div key={a.name} className="group rounded-2xl border border-night-700/60 bg-night-900/50 p-5 transition-all hover:border-moon-500/40 hover:bg-night-800/60">
              <div className="flex justify-center">
                <AgentAvatar agent={a.name} size={52} />
              </div>
              <h3 className="mt-4 text-center font-display text-sm font-bold">{a.name}</h3>
              <p className="mt-1.5 text-center text-xs leading-relaxed text-slate-400">{a.blurb}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 flex flex-col items-center gap-2 rounded-2xl border border-night-700/60 bg-night-900/40 p-6 text-center">
          <ShieldCheck className="text-alert-300" size={22} />
          <p className="max-w-2xl text-sm leading-relaxed text-slate-400">
            <span className="font-semibold text-slate-200">Governance by design:</span> value caps (anything
            over Rs 5,000 needs you), confidence floors (under 85% needs you), and irreversible
            categories — tax, legal, external contracts — always need you. Every action is
            timestamped on an audit trail.
          </p>
        </div>
      </section>

      {/* HOW / TECH */}
      <section className="border-y border-night-700/50 bg-night-900/40">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <div className="mb-10 text-center">
            <h2 className="font-display text-3xl font-bold">Real agents. Simulated world.</h2>
            <p className="mx-auto mt-2 max-w-2xl text-sm text-slate-400">
              The world (bills, email, calendar, prices) is a realistic mock — bank and email APIs
              are restricted in a competition sandbox. The reasoning is not: every agent makes real
              Gemini calls live, so you see actual AI output, not canned text.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {[
              {
                title: "Gemini 2.0 Flash agents",
                body: "Each of the five agents is a specialized system-prompted call with tool-style tasking. Orchestration via function calling; temperature 0.4 for decision-stable output.",
              },
              {
                title: "Time-compressed demo",
                body: "The overnight stream compresses 8 hours into 30 seconds with per-event night timestamps (11:47 PM, 1:23 AM…), so the autonomy feels real without waiting eight hours.",
              },
              {
                title: "Offline-proof fallback",
                body: "No API key at pitch time? A deterministic fallback layer produces the same professional reasoning. The demo has never had a failure state.",
              },
            ].map((c) => (
              <div key={c.title} className="rounded-2xl border border-night-700/60 bg-night-800/50 p-6">
                <h3 className="font-display text-base font-semibold text-moon-300">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{c.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-6 py-20 text-center">
        <div className="rounded-3xl border border-moon-500/25 bg-gradient-to-b from-night-800 to-night-900 p-10 shadow-2xl shadow-moon-500/10">
          <h2 className="font-display text-2xl font-bold md:text-3xl">
            Your next 6.5 hours, back in your day
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-slate-400">
            B2C at Rs 500/month for personal autonomy. B2B at Rs 5,000/month for SME invoicing, tax and
            follow-ups. B2G: citizen-services automation for a Digital Pakistan.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/demo"
              className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-moon-500 to-sage-400 px-6 py-3 font-display text-sm font-bold text-night-950 shadow-lg shadow-moon-500/25 transition-transform hover:scale-[1.03]"
            >
              <PlayCircle size={16} /> Live demo
            </Link>
            <Link
              href="/architecture"
              className="flex items-center gap-2 rounded-xl border border-night-600 bg-night-800 px-5 py-3 text-sm font-semibold text-slate-200 transition-colors hover:bg-night-700"
            >
              <Network size={15} /> Architecture
            </Link>
            <Link
              href="/pitch"
              className="flex items-center gap-2 rounded-xl border border-night-600 bg-night-800 px-5 py-3 text-sm font-semibold text-slate-200 transition-colors hover:bg-night-700"
            >
              <Mic size={15} /> Pitch script
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
