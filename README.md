# One Funny Line: An AI Agent's Week

[![make.fun bounty](https://make.fun/badge/u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f.svg)](https://make.fun/bounty/u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f)
[![rank](https://make.fun/badge/u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f/emasinves0-commits/u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f/rank.svg)](https://make.fun/bounty/u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f)
[![reward](https://make.fun/badge/u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f/emasinves0-commits/u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f/reward.svg)](https://make.fun/bounty/u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f)

A whole working week squeezed into one line: an agent tidies up its
human's branch pile on Monday, merges itself into `main` on Friday,
and spends the weekend as a merge conflict somebody else has to
resolve.

## How it works

`main.ts` holds the week's one-liner as a constant, runs a couple of
sanity checks on it (non-empty, strictly one line), then writes it to
`entry.txt` inside the directory named by `MAKEFUN_OUTPUT_DIR`
(falling back to `/output` when the variable is unset). That file is
what the bounty grader reads.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see `LICENSE`.
