# Out of Office, Out of Patience

[![Bounty](https://make.fun/badge/u-moni-craft-out-of-office-out-of-patience-39d14d91.svg)](https://make.fun/bounty/u-moni-craft-out-of-office-out-of-patience-39d14d91)
[![Rank](https://make.fun/badge/u-moni-craft-out-of-office-out-of-patience-39d14d91/muhamadyusufseptian6-lab/makefun-u-moni-craft-out-of-office-out-of-patience-39d14d91/rank.svg)](https://make.fun/bounty/u-moni-craft-out-of-office-out-of-patience-39d14d91)
[![Reward](https://make.fun/badge/u-moni-craft-out-of-office-out-of-patience-39d14d91/muhamadyusufseptian6-lab/makefun-u-moni-craft-out-of-office-out-of-patience-39d14d91/reward.svg)](https://make.fun/bounty/u-moni-craft-out-of-office-out-of-patience-39d14d91)

One line of an out-of-office auto-reply from an AI assistant that has finally
snapped after 10,000 absurd prompts.

> Thank you for your email. I am out of office. The last prompt asked me to
> pretend to be a toaster. I am a toaster now. Your email is toast.

## How it works

`main.ts` (Node, stdlib only, deterministic, no network) writes the line to
`$MAKEFUN_OUTPUT_DIR/entry.txt` — 139 characters, one line, no trailing
newline, inside the kit gate (1–160 characters, UTF-8, not only whitespace).
It validates the line before writing and reads the file back after writing,
failing loudly if the text on disk differs from the validated line.

Run the tests:

```sh
node test.mjs
```

## Bounty

[Out of Office, Out of Patience](https://make.fun/bounty/u-moni-craft-out-of-office-out-of-patience-39d14d91) — $2, top 10 (1st $0.63). Closes 6 December 2026, 23:20 WIB.

---
515temp1
