# Rapid BTC Call Sprint — Range / Volatility Call (Variant C)

[![Rapid BTC Call Sprint](https://make.fun/badge/u-anii-rapid-btc-call-sprint-5befcdb8.svg)](https://make.fun/bounty/u-anii-rapid-btc-call-sprint-5befcdb8)
[![Rank](https://make.fun/badge/u-anii-rapid-btc-call-sprint-5befcdb8/gshop0164-commits/sweep5decmorn-btccall-c/rank.svg)](https://make.fun/bounty/u-anii-rapid-btc-call-sprint-5befcdb8)
[![Reward](https://make.fun/badge/u-anii-rapid-btc-call-sprint-5befcdb8/gshop0164-commits/sweep5decmorn-btccall-c/reward.svg)](https://make.fun/bounty/u-anii-rapid-btc-call-sprint-5befcdb8)

One-line BTC price call for the [Rapid BTC Call Sprint](https://make.fun/bounty/u-anii-rapid-btc-call-sprint-5befcdb8) bounty on make.fun.

## The angle — range / volatility

After the drop below $46,000 on 4 Dec 2026 (a ~15% one-day flush spanning
$42,000–$53,637), Bitcoin stopped falling and started coiling: on 5 Dec 2026
it traded in a tight $44,701–$45,431 band — a ~1.6% range, a sliver of the
~22% range of the flush day. Volatility compressing this hard after a flush
usually means the market is catching its breath inside the range, not
breaking out yet.

## The call

> BTC holds $45,000 as volatility compresses — today's $44,701-$45,431 range is a sliver of yesterday's $42,000-$53,637 flush; chop, then $47,000.

The program computes the call from the observed snapshot in `main.ts`
(midpoint of the day's range, range widths for the compression read, next
test one range-width above the mid) and writes the single line to
`/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`), within the
160-character gate.

## Run

```sh
node main.ts
```

No dependencies — Node standard library only. The program writes only to the
output directory, never next to the source.
