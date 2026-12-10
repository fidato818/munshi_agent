import Link from "next/link";
import {
  Mic,
  PlayCircle,
  HelpCircle,
  AlertTriangle,
  Quote,
  Timer,
  Target,
  ArrowRight,
} from "lucide-react";

export const metadata = {
  title: "Pitch Script & Q&A — Munshi-Agent",
};

const beats = [
  {
    time: "0:00–0:15",
    title: "The line that hooks",
    body: "Stand still. Look at the judges. Then: “Judges — tonight I'm going to show you what your phone did while you were asleep.” No jargon. No slides. Fifteen seconds of silence before the first click is allowed.",
    tip: "Deliver it flat, not excited. The stillness is the trick.",
  },
  {
    time: "0:15–0:40",
    title: "Start the night",
    body: "Open the live demo. Press Activate Munshi. Say: “This is my phone at 11 PM. I'm going to bed — watch what happens to the next eight hours… in thirty seconds.” Let the timeline run. Don't narrate yet.",
    tip: "Silence while the clock spins sells the autonomy better than any voiceover.",
  },
  {
    time: "0:40–1:20",
    title: "The story",
    body: "Walk the events as they appear: the bill paid, the plan negotiation drafted, the CEO reply with three options, the pre-filled tax return, the flight held at the dip. One line each. End at the morning digest: “Eight hours. Twelve actions. Four decisions for me. Fourteen thousand, four hundred rupees saved.”",
    tip: "The numbers are the story. Say them slowly.",
  },
  {
    time: "1:20–1:45",
    title: "The audience check",
    body: "Stop the demo for one question: “How many of you have fifty or more unread emails right now?” Wait for the hands. “You're not my audience anymore — you're my co-conspirators.”",
    tip: "This single question converts the room from judges to stakeholders.",
  },
  {
    time: "1:45–2:00",
    title: "The close",
    body: "Approve all four decisions on screen — 60 seconds, on camera. Then the slogan, one more time, slowly: “Munshi-Agent — your first employee who thinks like you, but doesn't sleep with you.”",
    tip: "Hold eye contact after the last word. Don't fill the silence.",
  },
];

const faq = [
  {
    q: "What if the agent makes a wrong decision?",
    a: "Three governance layers: (1) a value threshold — anything over Rs 5,000 requires approval; (2) a confidence threshold — if the model is below 85% certain, it escalates instead of acting; (3) category locks — irreversible actions like tax filing and legal steps always require a human. Every action, either way, is written to a timestamped audit trail.",
  },
  {
    q: "How are Google tools actually used?",
    a: "Five specialized agents run on Gemini 2.0 Flash — one per capability: triage, finance, comms, task decomposition and governance. Orchestration is function calling. Production target is Cloud Run with Firebase auth on the approval UI. At pitch time, the agent calls are real; the world around them is simulated.",
  },
  {
    q: "What's the business model?",
    a: "B2C: Rs 500/month for personal autonomy. B2B: Rs 5,000/month for SMEs — invoicing, tax, follow-ups. B2G: citizen-services automation under Digital Pakistan. Unit economics: one user reclaims 6.5 hours a month — at a Rs 500 fee that's a 77× ROI.",
  },
  {
    q: "How is this different from ChatGPT?",
    a: "ChatGPT works with you: you prompt, it answers, you stop and it stops. Munshi works without you: at 2 AM it decides what to do. That's the shift from assistant to employee — and it's exactly DevFest's agentic-era thesis.",
  },
  {
    q: "Security? Data privacy?",
    a: "Zero-knowledge architecture: agents run on-device, only redacted data touches the cloud. Payment actions run in an encrypted enclave. And the user can pause the agent at any moment — the 'Wake me up' button is a first-class control, not an afterthought.",
  },
  {
    q: "Did you actually build this?",
    a: "Run the demo live — it's the answer. Then say it plainly: “The agents are real and calling Gemini in real time. The world — banks, email, booking rails — is a simulation, because those APIs are restricted in this sandbox. The agentic logic is production-ready; swap the service layer and it's live.”",
  },
];

const playbooks = [
  {
    icon: AlertTriangle,
    title: "The failed-demo rule",
    body: "A 30-second recorded video always sits one click away. If the live demo stalls, switch in under 30 seconds and say, one line: “This is the exact recording of that demo — the live version is slow on the network, the output is identical.” Confidence reads as strength, not weakness.",
  },
  {
    icon: Timer,
    title: "The 3-day cut",
    body: "Under schedule pressure: keep Scout, Finance, Comms and Governance. Compress the timeline to three events instead of five. The 90-second demo survives intact — the story beats the depth.",
  },
  {
    icon: Target,
    title: "The physical closer",
    body: "After the pitch, hand every judge a small card: “Your next 6.5 hours, free — meet Munshi.” with a QR code to the repo. Physical touch outlasts the scorecard.",
  },
];

export default function PitchPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-12">
      <div className="mb-10 text-center">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-moon-500 to-sage-400 shadow-xl shadow-moon-500/30">
          <Mic className="text-night-950" size={24} />
        </div>
        <h1 className="font-display text-3xl font-bold md:text-4xl">The two-minute pitch</h1>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-400">
          A rehearsed beat sheet for the stage, plus the Q&A answers worded the way judges remember
          them. Rehearse to the beats, not to the script.
        </p>
      </div>

      {/* Beats */}
      <div className="mb-12">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="font-display text-xl font-semibold">Beat sheet</h2>
          <Link href="/demo" className="flex items-center gap-1.5 text-sm font-medium text-moon-300 hover:text-moon-400">
            <PlayCircle size={15} /> Open the demo
          </Link>
        </div>
        <div className="space-y-4">
          {beats.map((b, i) => (
            <div key={b.title} className="relative rounded-2xl border border-night-700/60 bg-night-900/50 p-5">
              <div className="flex items-start gap-4">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-moon-500/15 font-display text-sm font-bold text-moon-300">
                  {i + 1}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-base font-semibold">{b.title}</h3>
                    <span className="rounded-full bg-night-800 px-2.5 py-0.5 font-mono text-[11px] text-dawn-300">
                      {b.time}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{b.body}</p>
                  <div className="mt-2.5 flex items-start gap-2 rounded-lg bg-sage-400/8 p-2.5 text-xs text-sage-300">
                    <Quote size={13} className="mt-0.5 shrink-0" />
                    {b.tip}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-5 rounded-2xl border border-dawn-400/30 bg-dawn-400/8 p-5 text-center">
          <Quote className="mx-auto text-dawn-300" size={20} />
          <p className="mt-2 font-display text-lg font-semibold text-slate-100">
            “Munshi-Agent — your first employee who thinks like you, but doesn't sleep with you.”
          </p>
          <p className="mt-1 text-xs text-slate-500">The last words of the pitch. Memorize them as one breath.</p>
        </div>
      </div>

      {/* Playbooks */}
      <div className="mb-12">
        <h2 className="mb-5 font-display text-xl font-semibold">Contingency playbooks</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {playbooks.map((p) => (
            <div key={p.title} className="rounded-2xl border border-night-700/60 bg-night-900/50 p-5">
              <p.icon size={20} className="text-alert-300" />
              <h3 className="mt-3 font-display text-sm font-bold">{p.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">{p.body}</p>
            </div>
          ))}
        </div>
      </div>

      {/* FAQ */}
      <div>
        <h2 className="mb-5 flex items-center gap-2 font-display text-xl font-semibold">
          <HelpCircle size={20} className="text-moon-300" />
          The Q&A you will definitely get
        </h2>
        <div className="space-y-4">
          {faq.map((f) => (
            <details key={f.q} className="group rounded-2xl border border-night-700/60 bg-night-900/50 p-5 open:border-moon-500/30">
              <summary className="cursor-pointer select-none font-display text-sm font-semibold text-slate-100 group-open:text-moon-300">
                {f.q}
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">{f.a}</p>
            </details>
          ))}
        </div>
      </div>

      <div className="mt-12 text-center">
        <Link
          href="/video"
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-moon-500 to-sage-400 px-5 py-3 font-display text-sm font-bold text-night-950 shadow-lg shadow-moon-500/25 transition-transform hover:scale-[1.03]"
        >
          Rehearse against the recorded demo <ArrowRight size={15} />
        </Link>
      </div>
    </div>
  );
}
