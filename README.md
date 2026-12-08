# Prediction: Solana's Lowest Price in the Next 24 Hours

[![make.fun · u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b](https://make.fun/badge/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b.svg)](https://make.fun/bounty/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b)
[![rank](https://make.fun/badge/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b/pasukangaming/solana-lowest-price-call/rank.svg)](https://make.fun/bounty/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b)
[![reward](https://make.fun/badge/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b/pasukangaming/solana-lowest-price-call/reward.svg)](https://make.fun/bounty/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b)

A small program that writes one bold SOL lowest-price call for the next 24 hours (9 Dec 2026).
Entry for the [Prediction: Solana's Lowest Price in the Next 24 Hours](https://make.fun/bounty/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b)
bounty on make.fun.

## The call

> $56.00 is SOL's lowest price in the next 24h as the 7-day slide breaks $58 support and sellers keep control.

One sentence, **108 characters** — inside the 1–400 character gate. It puts the
specific number first, then earns it with the trend behind it.

## How the call is derived

`main.ts` computes the call from a researched market snapshot (8 Dec 2026,
~14:40 UTC — CoinGecko):

| Input | Value |
| --- | --- |
| Spot SOL/USD at build time | ~$59.72 |
| 24h range | $58.72 – $62.13 |
| 24h change | about −1.8% |
| 7d change | about −18.7% |
| SOL a week earlier | ~$73.50 |

- **Direction — down.** A −18% week with almost no bounce and a fresh leg
  lower today means momentum, not a bottom. The next 24 hours should print
  a new low below today's $58.72.
- **Floor — $56.00.** Spot less ~6% (one more leg of the same slide),
  floored to the nearest $0.25: below today's low, below the $58 support,
  and a round number the market will test.
- **Support broken — $58.** Today's 24h low floored to the dollar. Losing
  it is what opens the door to the mid-$50s.

Nothing in the output is a hardcoded magic string: the floor and the support
level are both computed from the researched snapshot, and the program refuses
to write the file if the derived levels are inconsistent with the snapshot.

## Run it

```sh
node main.ts
```

Requires Node 22+ (uses Node's built-in TypeScript support, no dependencies).
The program writes the call to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default
`output/entry.txt`), then reads it back and verifies it: UTF-8, 1–400
characters, a single line, no trailing newline.

## License

MIT — see [LICENSE](LICENSE).
