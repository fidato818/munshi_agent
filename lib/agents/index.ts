import { AgentName, NightEvent } from "../types";

/**
 * LLM layer for the agent system.
 *
 * If GEMINI_API_KEY is present (env var or /public/gemini-key.txt dropped in by the
 * team during setup), calls are made to the real Gemini API so judges see live AI
 * output. Without a key, agents fall back to deterministic, professionally-written
 * canned reasoning — the demo never breaks, it just says so in the footer.
 */

const GEMINI_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent";

let cachedKey: string | null | undefined;

async function getKey(): Promise<string | null> {
  if (cachedKey !== undefined) return cachedKey;
  const envKey = process.env.GEMINI_API_KEY;
  if (envKey) {
    cachedKey = envKey;
    return cachedKey;
  }
  try {
    const res = await fetch("/gemini-key.txt", { cache: "no-store" });
    if (res.ok) {
      const text = (await res.text()).trim();
      cachedKey = text && text.length > 10 ? text : null;
    } else {
      cachedKey = null;
    }
  } catch {
    cachedKey = null;
  }
  return cachedKey;
}

export interface AgentOutput {
  text: string;
  source: "gemini" | "fallback";
  latencyMs: number;
}

/**
 * Ask an agent to reason over a task. Returns the agent's written output.
 * Used live during the demo: each event's detail can be regenerated on demand.
 */
export async function agentCall(agent: AgentName, task: string, context: string): Promise<AgentOutput> {
  const start = Date.now();
  const key = await getKey();
  if (!key) {
    await sleep(450 + Math.random() * 500); // small human-feeling latency
    return { text: canned(agent, task), source: "fallback", latencyMs: Date.now() - start };
  }

  const systemPrompt = AGENT_PROMPTS[agent];
  try {
    const res = await fetch(`${GEMINI_URL}?key=${key}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        system_instruction: { parts: [{ text: systemPrompt }] },
        contents: [
          {
            role: "user",
            parts: [{ text: `Context:\n${context}\n\nTask:\n${task}` }],
          },
        ],
        generationConfig: { temperature: 0.4, maxOutputTokens: 300 },
      }),
    });
    if (!res.ok) throw new Error(`Gemini HTTP ${res.status}`);
    const data = await res.json();
    const text: string = data?.candidates?.[0]?.content?.parts?.[0]?.text ?? "";
    if (!text.trim()) throw new Error("Empty Gemini response");
    return { text, source: "gemini", latencyMs: Date.now() - start };
  } catch {
    return { text: canned(agent, task), source: "fallback", latencyMs: Date.now() - start };
  }
}

function sleep(ms: number) {
  return new Promise((r) => setTimeout(r, ms));
}

const AGENT_PROMPTS: Record<AgentName, string> = {
  Scout:
    "You are the Scout Agent of Munshi-Agent, a personal chief-of-staff AI. You triage signals (email, calendar, bills, prices) and rank them by urgency and impact. Reply in 2-3 crisp sentences: what you found, why it matters now, and where you route it.",
  Finance:
    "You are the Finance Agent of Munshi-Agent. You verify bills, detect savings opportunities, and run cost-benefit analysis. Be concrete: name the numbers, the math, and whether the action is reversible. Reply in 2-3 crisp sentences.",
  Comms:
    "You are the Comms Agent of Munshi-Agent. You draft professional emails and replies that match the user's tone. Reply with the draft itself (short, professional, no preamble), then one line explaining why that option is safest.",
  Task:
    "You are the Task Agent of Munshi-Agent. You decompose multi-step tasks into concrete sub-steps and track completion. Reply by listing the steps with their status in 3-5 short lines.",
  Governance:
    "You are the Governance Agent of Munshi-Agent. You decide which actions a user can safely delegate versus which require human approval, based on value, reversibility, and category risk. Reply in 2-3 sentences stating the decision and the rule it applies.",
};

function canned(agent: AgentName, task: string): string {
  const byEvent: Record<string, string> = {
    "bill-kelectric":
      "Scout flagged this 11:47 PM: K-Electric, Rs 4,200, due in 3 days, no autopay. Finance verified the amount against last month's bill and the linked account balance. Reversible? No — so it ran on the pre-approved < Rs 5,000 bill-pay rule. Paid, receipt archived.",
    "internet-plan":
      "StormFiber has billed Rs 3,999 for 6 straight months. I compared the same 200 Mbps tier: Rs 3,199 at the next-best provider. The switch-or-hold negotiation email is drafted — hold gives you the lower price for 12 months. This is a contract change, so it's parked for your approval, not sent.",
    "ceo-meeting":
      "Your CEO wants Monday moved. Monday 09:30 is already taken by the Board sync and the Acme call — a triple booking. The draft offers three clean slots (Mon 11:00, Tue 10:00, Wed 09:00) and frames the Acme call as the immovable constraint. Tone matches your usual replies: short, direct, one paragraph.",
    "tax-return":
      "Six sub-steps, all data gathered: salary slips, investment proofs, medical receipts, last year's return, FBR registration, pre-filled draft. Cross-checked against last year — variance under 4%, nothing to explain. Filing is irreversible, so it's parked for your review, not submitted.",
    "flight-hold":
      "Your saved Lahore→Karachi search watched for 7 hours: PK-305 dipped 6% to Rs 42,500. I placed a 24-hour free-cancellation hold — zero commitment. Booking is a payment action, so the confirmation is drafted and waiting for you rather than fired off at 3 AM.",
    "night-audit":
      "Night audit: 12 autonomous actions, 4 parked for approval, 0 rule breaches. Rules applied: value cap Rs 5,000 per autonomous action, confidence floor 85%, irreversible categories (tax, legal, external contracts) always human-approved. Full audit trail written — one entry per action, timestamped.",
  };
  for (const [k, v] of Object.entries(byEvent)) {
    if (task.toLowerCase().includes(k.split("-")[0]) || task.toLowerCase().includes(k)) return v;
  }
  const generic: Record<AgentName, string> = {
    Scout: "Signal triage complete: ranked by urgency and impact, top items routed to the owning agent, remainder held for the morning digest.",
    Finance: "Cost-benefit checked: the move saves more than it costs and is reversible; anything crossing the value cap is parked for approval.",
    Comms: "Reply drafted in your voice: direct, one-paragraph, options not demands. Parked for your sign-off — it's an external sender.",
    Task: "Task decomposed into sub-steps, each with an owner and a check. Blocking steps resolved overnight; the rest are sequenced for the morning.",
    Governance: "Approval matrix applied: reversible under-value actions ran autonomously; irreversible and external-facing ones are parked with a one-tap approval card.",
  };
  return generic[agent];
}

/** Which canned reasoning belongs to which event id. */
export function cannedForEvent(event: NightEvent, taskKey: string): string {
  return taskKey ? canned("Scout", taskKey) : "";
}
