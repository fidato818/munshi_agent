"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Play,
  Film,
  Video,
  Upload,
  Check,
  X,
  Clapperboard,
  ArrowRight,
  MonitorUp,
} from "lucide-react";
import { nightEvents } from "@/lib/mock-data";
import { nightClockLabel } from "@/lib/timeline";

const SCRIPT_CHAPTERS = [
  { t: "0:00", label: "Hook — “what your phone did while you slept”" },
  { t: "0:15", label: "Activate Munshi — the night begins" },
  { t: "0:40", label: "Story beats — bill, plan, CEO, tax, flight" },
  { t: "1:20", label: "Audience check — “50+ unread emails?”" },
  { t: "1:45", label: "Approve all 4 — the 60-second morning" },
  { t: "1:55", label: "Slogan close" },
];

export default function VideoPage() {
  const [videoStatus, setVideoStatus] = useState<"unknown" | "present" | "absent">("unknown");
  const [attempted, setAttempted] = useState(false);

  const tryLoad = () => {
    setAttempted(true);
    const v = document.createElement("video");
    v.preload = "metadata";
    v.src = "/demo-recording.mp4";
    const timer = setTimeout(() => setVideoStatus("absent"), 4000);
    v.addEventListener("loadedmetadata", () => {
      clearTimeout(timer);
      setVideoStatus("present");
    });
    v.addEventListener("error", () => {
      clearTimeout(timer);
      setVideoStatus("absent");
    });
  };

  return (
    <div className="mx-auto max-w-4xl px-6 py-12">
      <div className="mb-8 text-center">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-moon-500 to-sage-400 shadow-xl shadow-moon-500/30">
          <Film className="text-night-950" size={24} />
        </div>
        <h1 className="font-display text-3xl font-bold md:text-4xl">The backup that wins</h1>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-400">
          The recorded version of the live demo — your insurance policy and your rehearsal tool. Drop a
          30-second screen capture at <code className="rounded bg-night-800 px-1.5 py-0.5 text-xs text-moon-300">public/demo-recording.mp4</code>{" "}
          and it plays right here. The chapter sheet below is what you cut against.
        </p>
      </div>

      {/* Player */}
      <div className="mb-8 overflow-hidden rounded-2xl border border-night-700/70 bg-night-900 shadow-2xl">
        <div className="relative aspect-video">
          {videoStatus === "present" ? (
            <video src="/demo-recording.mp4" controls className="h-full w-full bg-black" />
          ) : (
            <button
              onClick={tryLoad}
              className="group absolute inset-0 flex flex-col items-center justify-center gap-4 bg-gradient-to-br from-night-800 via-night-900 to-black"
            >
              <div className="relative">
                <div className="absolute inset-0 rounded-full bg-moon-500/30 blur-2xl transition-transform group-hover:scale-110" />
                <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-moon-500 to-sage-400 shadow-2xl transition-transform group-hover:scale-105">
                  <Play className="ml-1 text-night-950" size={34} />
                </div>
              </div>
              <div className="text-center">
                <p className="font-display text-lg font-semibold text-slate-100">
                  {videoStatus === "absent" ? "No recording found yet" : "Load the recording"}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  {videoStatus === "absent"
                    ? "Place your 30s screen capture at public/demo-recording.mp4, then click again."
                    : "Checking for public/demo-recording.mp4 …"}
                </p>
              </div>
              <span className="flex items-center gap-1.5 rounded-full border border-night-600 bg-night-800/80 px-3 py-1.5 text-[11px] text-slate-400">
                <MonitorUp size={13} /> Record the live demo on this page, export, and drop it in
              </span>
            </button>
          )}
          {videoStatus === "absent" && attempted ? (
            <div className="absolute right-3 top-3 flex items-center gap-1.5 rounded-full bg-alert-400/15 px-3 py-1 text-[11px] font-semibold text-alert-300">
              <X size={12} /> Add the file to see it play
            </div>
          ) : null}
        </div>
      </div>

      {/* Chapters */}
      <div className="mb-10">
        <h2 className="mb-4 flex items-center gap-2 font-display text-lg font-semibold">
          <Clapperboard size={18} className="text-moon-300" /> Edit the recording to these chapters
        </h2>
        <div className="grid gap-2.5 sm:grid-cols-2">
          {SCRIPT_CHAPTERS.map((c) => (
            <div key={c.t} className="flex items-center gap-3 rounded-xl border border-night-700/60 bg-night-900/50 p-3.5">
              <span className="shrink-0 rounded-lg bg-moon-500/15 px-2.5 py-1 font-mono text-xs font-bold text-moon-300">
                {c.t}
              </span>
              <span className="text-xs leading-relaxed text-slate-400">{c.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Recording guide */}
      <div className="mb-10 rounded-2xl border border-sage-400/20 bg-sage-400/6 p-6">
        <h2 className="flex items-center gap-2 font-display text-base font-semibold text-sage-300">
          <Upload size={17} /> How to make the backup in 10 minutes
        </h2>
        <ol className="mt-4 space-y-2.5 text-sm text-slate-300">
          <li>1 · Open <Link href="/demo" className="text-moon-300 underline underline-offset-2">/demo</Link> on the laptop that will run the pitch — same screen, same browser, 1080p.</li>
          <li>2 · Record with the OS screen recorder (or any browser extension). Start at “Activate Munshi”, end at “All 4 approved”. Target: 30–40 seconds of demo + your two closing lines.</li>
          <li>3 · Export H.264 MP4, under 30 MB, name it exactly <code className="rounded bg-night-800 px-1.5 py-0.5 text-xs text-moon-300">demo-recording.mp4</code> in the <code className="rounded bg-night-800 px-1.5 py-0.5 text-xs text-moon-300">public/</code> folder.</li>
          <li>4 · Reboot the dev server, return here, and confirm the player loads. Then rehearse: live demo fails → switch to this page in under 30 seconds.</li>
        </ol>
      </div>

      {/* The night you're recording */}
      <div>
        <h2 className="mb-4 font-display text-lg font-semibold">The night, for reference</h2>
        <div className="rounded-2xl border border-night-700/60 bg-night-900/50 p-5">
          <div className="space-y-2">
            {nightEvents.map((e) => (
              <div key={e.id} className="flex items-start gap-3 text-sm">
                <span className="w-20 shrink-0 font-mono text-[11px] text-moon-400">{nightClockLabel(e.minute)}</span>
                <span className="text-slate-400">{e.title}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-10 text-center">
        <Link
          href="/demo"
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-moon-500 to-sage-400 px-5 py-3 font-display text-sm font-bold text-night-950 shadow-lg shadow-moon-500/25 transition-transform hover:scale-[1.03]"
        >
          <Video size={16} /> Record from the live demo <ArrowRight size={15} />
        </Link>
      </div>
    </div>
  );
}
