import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Daily Solana Research Formula: a practical AI workflow formula,
// roughly 900-1400 chars, that survives a quiet Sunday and a violent day.
const paragraphs: string[] = [
  "DAILY SOLANA BRIEF — run at 07:00 UTC, in this order, and never skip a step because yesterday was quiet.",
  "1) Price first: SOL/USD from Pyth and Birdeye; note the 24h change, distance from the 20-day mean, and perp funding on Drift/Bybit. Flag only if the move exceeds 6% or funding passes ±0.05% per 8h — smaller is weather, not signal. 2) On-chain pulse: Solscan and Helius for whale moves over 50,000 SOL, DEX volume on Raydium/Jupiter versus its 7-day median, active addresses, and median priority fee. Two of four deviating over 40% from median means regime change; one alone is noise. 3) Ecosystem scan: Solana Foundation blog, validator client releases (Agave/Firedancer), top-20 token unlocks this week — a client upgrade or unlock over 2% of float outranks any price wiggle. 4) Sentiment last, weighted least: X mentions and LunarCrush may only confirm a move seen in steps 1-2; sentiment alone never triggers an alert.",
  "Output: five lines maximum — regime (risk-on, risk-off, or quiet), the one number that matters, what would change my mind, and the next scheduled catalyst. Alerts fire only on threshold breaches, deduplicated by cause with a 4-hour cooldown, escalating to a second ping only if the breach deepens by another 50%. On a violent day the same thresholds hold; on a quiet Sunday the brief still ships, one line: 'Nothing crossed a threshold — that is the news.'",
];

const entry: string = paragraphs.join("\n\n");

if (entry.length < 900 || entry.length > 1400) {
  throw new Error(`entry length ${entry.length} outside 900-1400 chars`);
}
for (const required of ["Pyth", "Helius", "cooldown", "6%", "50,000 SOL"]) {
  if (!entry.includes(required)) {
    throw new Error(`entry missing required element: ${required}`);
  }
}

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n");
console.log(entry);
