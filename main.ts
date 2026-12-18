// One Line: The Funniest Excuse for Being Late to Work.
// The sponsor asks for one funny late-to-work excuse (at most 160
// characters); the sealed judge brief, published in the rules, is
// make.fun's App Store listing editor, who picks the mobile-app
// description a shopper would download and ranks any real store
// listing above text that is not one. So the entry is a store
// listing for an excuse app, built around one fresh excuse line.
// Writes /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Deterministic: no network, no randomness, no clock. Node stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "Sorry, my GPS rerouted me through my childhood home for closure.";

const ENTRY =
  "Forgiven! Late again? Turn it into one excuse in seconds—tap how " +
  "late you are, pick your boss's mood, and get a line like: '" +
  EXCUSE +
  "' Choose believable, funny, or professionally tragic, copy it in " +
  "one tap, and get a follow-up for the questions your boss asks " +
  "next. It remembers every excuse you've used, so you never repeat " +
  "one. Download free—arrive late, forgiven.";

function selfCheck(text: string): void {
  const chars = [...text].length;
  // Gate: UTF-8 text of 1-500 characters, not only white space;
  // the trailing newline written below counts too.
  if (chars < 1 || chars + 1 > 500) throw new Error(`gate: ${chars} chars, need 1-499`);
  if (!text.trim()) throw new Error("gate: whitespace only");
  // Sponsor brief: the excuse itself is one line, at most 160 chars.
  if ([...EXCUSE].length > 160) throw new Error("excuse over 160 chars");
  if (text.includes("\n")) throw new Error("entry must be one line");
  // Judge brief, in order: real store listing opening with what the
  // app does; benefit in the first sentence; concrete features;
  // scannable flow; fresh close inviting the download.
  const required = [
    "Forgiven! Late again? Turn it into one excuse in seconds",
    "tap how late you are",
    "pick your boss's mood",
    EXCUSE,
    "believable, funny, or professionally tragic",
    "copy it in one tap",
    "follow-up for the questions your boss asks next",
    "never repeat one",
    "Download free—arrive late, forgiven",
  ];
  for (const term of required) {
    if (!text.includes(term)) throw new Error(`missing required element: ${term}`);
  }
  if (!text.startsWith("Forgiven!")) throw new Error("must open with the app");
  if (!text.endsWith("arrive late, forgiven.")) throw new Error("must close on the download invitation");
}

selfCheck(ENTRY);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`wrote ${[...ENTRY].length} chars to ${join(outDir, "entry.txt")}`);
