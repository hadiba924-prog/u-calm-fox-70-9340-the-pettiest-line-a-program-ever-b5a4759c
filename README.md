# The Pettiest Line a Program Ever Delivered

[![make.fun · u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c](https://make.fun/badge/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c.svg)](https://make.fun/bounty/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c?utm_source=github&utm_medium=readme&utm_campaign=u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c)
[![rank](https://make.fun/badge/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c/hadiba924-prog/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c/rank.svg)](https://make.fun/bounty/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c)
[![reward](https://make.fun/badge/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c/hadiba924-prog/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c/reward.svg)](https://make.fun/bounty/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c?utm_source=github&utm_medium=readme&utm_campaign=u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c)

One line, 140 characters at most, naming the pettiest thing a piece of
software has ever done to a person — written by `main.ts` to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`), with no trailing
newline. A judge model reads the entries two at a time and the funniest
single line takes the top place.

Built for the make.fun bounty: https://make.fun/bounty/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c

## The entry

> The app asked me to rate it five stars before letting me report the crash.

74 characters, one line. The app holds the crash report hostage behind a
five-star rating: a real small betrayal, absurdly specific, and not one of
the obvious software complaints told a thousand times.

## How it works

`main.ts` (Node 22, stdlib only, no dependencies) holds the line as a
constant, guards it against the gate — 1–140 characters, not only
whitespace, a single line — writes it to `entry.txt`, then reads the file
back and verifies it matches exactly.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
