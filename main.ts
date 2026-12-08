// Prediction: Solana's Lowest Price in the Next 24 Hours
// make.fun bounty u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b
//
// A small program that turns a researched SOL market snapshot into one
// committed lowest-price call and writes it to
// $MAKEFUN_OUTPUT_DIR/entry.txt.
//
// Snapshot researched 8 Dec 2026, ~14:40 UTC (CoinGecko):
//   * Spot SOL/USD at build time:              ~$59.72
//   * 24h range:                                $58.72 - $62.13
//   * 24h change:                               about -1.8%
//   * 7d change:                                about -18%
//   * 7d tape:                                  $73.50 a week ago, sliding
//     almost every day since, no real bounce — sellers own the tape.
//
// Reasoning behind the call:
//   * Direction: DOWN. A -18% week with no bounce and a fresh leg lower
//     today means momentum, not a bottom. The next 24 hours should print
//     a new low below today's $58.72.
//   * Floor: spot less ~6% (one more leg of the same slide), floored to
//     the nearest $0.25. That lands on $56.00 — below today's low, below
//     the $58 support, and a round number the market will test.
//   * Support broken: today's 24h low, floored to the dollar = $58.
//     Losing it is what opens the door to the mid-$50s.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// --- Researched market snapshot (8 Dec 2026, ~14:40 UTC) ------------------
const SPOT = 59.72; // SOL/USD at build time (CoinGecko)
const DAY_LOW = 58.72; // 24h low at build time
const DAY_HIGH = 62.13; // 24h high at build time
const WEEK_AGO = 73.5; // SOL/USD roughly 7 days earlier
const WEEK_DROP_PCT = ((WEEK_AGO - SPOT) / WEEK_AGO) * 100; // ~18.7%

// --- Derivation -------------------------------------------------------------
function floorTo(value, step) {
  return Math.floor(value / step) * step;
}

// One more leg of the slide: spot less 6%, floored to the nearest quarter.
const floorPrice = floorTo(SPOT * 0.94, 0.25);

// The support that has to break first: today's low, floored to the dollar.
const support = floorTo(DAY_LOW, 1);

const money = (n) => `$${n.toFixed(2)}`;
// Support is a whole-dollar level, so it reads cleaner without cents.
const wholeDollars = (n) => `$${n.toFixed(0)}`;

// One committed sentence: the number first, then the reason it earns it.
const call =
  `${money(floorPrice)} is SOL's lowest price in the next 24h as the ` +
  `7-day slide breaks ${wholeDollars(support)} support and sellers keep control.`;

// --- Gate checks (published rules: UTF-8 text, 1-400 chars, one line) ------
const charCount = [...call].length;
if (charCount < 1 || charCount > 400) {
  throw new Error(`entry.txt must be 1-400 chars, got ${charCount}`);
}
if (call.trim().length === 0) {
  throw new Error("entry.txt must not be only whitespace");
}
if (call.includes("\n") || call.includes("\r")) {
  throw new Error("entry.txt must be a single line");
}
if (!(floorPrice < support && support < SPOT && SPOT < DAY_HIGH)) {
  throw new Error("derived levels are inconsistent with the snapshot");
}
if (WEEK_DROP_PCT < 10) {
  throw new Error("expected a heavy weekly slide, got only " + WEEK_DROP_PCT.toFixed(1) + "%");
}

// --- Write ------------------------------------------------------------------
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "output";
let outPath;
try {
  mkdirSync(outDir, { recursive: true });
  outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, call, "utf8");
} catch {
  // Fall back to the working directory if the configured dir is unusable.
  outPath = join(".", "entry.txt");
  writeFileSync(outPath, call, "utf8");
}

// --- Read-back verification -------------------------------------------------
const written = readFileSync(outPath, "utf8");
if (written !== call) {
  throw new Error("entry.txt on disk does not match the generated call");
}
if (written.endsWith("\n") || written.endsWith("\r")) {
  throw new Error("entry.txt must not end with a newline");
}

console.log(call);
console.log(
  `OK: ${charCount} chars | spot ${money(SPOT)} | 24h ${money(DAY_LOW)}-${money(DAY_HIGH)} ` +
    `| 7d -${WEEK_DROP_PCT.toFixed(1)}% | floor ${money(floorPrice)} | support ${wholeDollars(support)} | no trailing newline`,
);
