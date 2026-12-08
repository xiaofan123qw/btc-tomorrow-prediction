// BTC Tomorrow: Sharpest Price Call Wins
// Writes one two-sentence BTC call for tomorrow (<=400 chars) to /output/entry.txt.
// Node 22, standard library only, no network, deterministic.
// Revised after DeepSeek review: invalidation moved below the weekend low
// ($46,000 conflicted with the $41,000 low, so the call would already be
// dead on arrival); now $40,500, just under the weekend low.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CALL =
  "Tomorrow BTC rallies to $50,000: the Fed's 25bp hike, due at 2pm ET on " +
  "December 9, is 95% priced in, so the decision lifts the overhang and the " +
  "relief bounce off the weekend low near $41,000 extends on returning ETF " +
  "inflows. This call is dead if BTC trades below $40,500.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "out";
mkdirSync(outDir, { recursive: true });
// The gate allows 1-400 characters: fail loudly instead of shipping an invalid entry.
if (CALL.length < 1 || CALL.length > 400) {
  throw new Error(
    `call is ${CALL.length} characters, outside the 1-400 gate`,
  );
}
if (CALL.includes("\n")) {
  throw new Error("call must not contain a newline");
}
// A leading or trailing space would waste gate characters and look sloppy.
if (CALL !== CALL.trim()) {
  throw new Error("call must not start or end with white space");
}
// No trailing newline: the gate counts every character, 1-400.
writeFileSync(join(outDir, "entry.txt"), CALL, "utf8");
process.stderr.write(
  `btc-tomorrow: wrote ${join(outDir, "entry.txt")} (${CALL.length} chars)\n`,
);
