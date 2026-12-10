"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Moon, PlayCircle, Film, Network, Mic } from "lucide-react";

const links = [
  { href: "/demo", label: "Live Demo", icon: PlayCircle },
  { href: "/video", label: "Demo Video", icon: Film },
  { href: "/architecture", label: "Architecture", icon: Network },
  { href: "/pitch", label: "Pitch Script", icon: Mic },
];

export default function Navbar() {
  const pathname = usePathname();
  return (
    <header className="sticky top-0 z-50 border-b border-night-700/60 bg-night-950/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link href="/" className="group flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-moon-500 to-sage-400 shadow-lg shadow-moon-500/30 transition-transform group-hover:scale-105">
            <Moon className="h-4.5 w-4.5 text-night-950" size={18} />
          </div>
          <div>
            <div className="font-display text-base font-semibold tracking-tight">Munshi-Agent</div>
            <div className="text-[11px] leading-tight text-slate-400">Works while you sleep</div>
          </div>
        </Link>
        <nav className="hidden items-center gap-1 md:flex">
          {links.map(({ href, label, icon: Icon }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm transition-colors ${
                  active
                    ? "bg-night-800 text-moon-300"
                    : "text-slate-400 hover:bg-night-800/60 hover:text-slate-200"
                }`}
              >
                <Icon size={15} />
                {label}
              </Link>
            );
          })}
        </nav>
        <Link
          href="/demo"
          className="rounded-lg bg-gradient-to-r from-moon-500 to-sage-400 px-4 py-2 text-sm font-semibold text-night-950 shadow-lg shadow-moon-500/25 transition-transform hover:scale-[1.03]"
        >
          Start the Night
        </Link>
      </div>
      {/* mobile nav */}
      <nav className="flex items-center gap-1 overflow-x-auto border-t border-night-800/60 px-4 py-2 md:hidden">
        {links.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            className={`whitespace-nowrap rounded-lg px-3 py-1.5 text-sm ${
              pathname === href ? "bg-night-800 text-moon-300" : "text-slate-400"
            }`}
          >
            {label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
