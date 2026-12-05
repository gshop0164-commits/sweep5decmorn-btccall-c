// Rapid BTC Call Sprint — variant C: range / volatility.
//
// BTC crashed below $46,000 on 4 Dec 2026 (-15% in 24h, flush range
// $42,000-$53,637) and is now consolidating near $44,500-$45,400 on
// 5 Dec 2026. The call below is computed from those observed levels:
// the midpoint of today's tight range, with the volatility-compression
// read (today's range ~1.6% vs yesterday's ~22%) as the signal.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Observed market snapshot, 5 Dec 2026 ~09:45 WIB (02:45 UTC):
// BTC ~$44,500 after the drop below $46,000; 4 Dec flush range
// $42,000-$53,637 (prev close $52,190); 5 Dec range so far
// $44,701-$45,431.
const snapshot = {
  last: 44500,
  prevClose: 52190,
  dayLow: 44701,
  dayHigh: 45431,
  prevLow: 42000,
  prevHigh: 53637,
};

function roundTo(value: number, step: number): number {
  return Math.round(value / step) * step;
}

function usd(value: number): string {
  return value.toLocaleString("en-US");
}

function main(): void {
  // Mid-range call: the middle of today's compressed range.
  const mid = roundTo((snapshot.dayLow + snapshot.dayHigh) / 2, 500);
  const dayRangePct = ((snapshot.dayHigh - snapshot.dayLow) / mid) * 100;
  const prevRangePct =
    ((snapshot.prevHigh - snapshot.prevLow) / snapshot.prevClose) * 100;
  // Next test: one range-width above the mid, rounded to $500.
  const nextTest = roundTo(mid * 1.045, 500);

  const call =
    `BTC holds $${usd(mid)} as volatility compresses — today's ` +
    `$${usd(snapshot.dayLow)}-$${usd(snapshot.dayHigh)} range is a sliver ` +
    `of yesterday's $${usd(snapshot.prevLow)}-$${usd(snapshot.prevHigh)} ` +
    `flush; chop, then $${usd(nextTest)}.`;

  // Gate: the bounty requires a single line of 1-160 characters.
  if (call.includes("\n") || call.length < 1) {
    throw new Error("Call must be a single non-empty line");
  }
  if (call.length > 160) {
    throw new Error(
      `Call is ${call.length} chars, over the 160 cap: ${call}`,
    );
  }
  if (dayRangePct >= prevRangePct) {
    throw new Error("Volatility-compression read does not hold");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), call, "utf8");
  console.log(call);
  console.log(
    `(${call.length} chars; day range ${dayRangePct.toFixed(1)}% vs prev ${prevRangePct.toFixed(1)}%)`,
  );
}

main();
