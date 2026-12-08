import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// v2 call, built from live BTC ~$47,545 (Finnhub, Binance BTC/USDT,
// 2026-12-08 10:29:34 UTC). Fresh numbers — not v1's $49,500 / $45,875.
// Thesis: the bounce off the ~$43k low keeps running into the Fed rate
// decision as traders front-run it; today's $48,267 high is the next magnet.
// Dead if BTC breaks below $46,050 (just under today's $46,067 low).
const entry =
  "Tomorrow BTC breaks today's $48,267 high and runs to $49,100 as traders front-run the Fed rate decision and buy the breakout. Invalidated the moment BTC trades below $46,050.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
