# alarm5am-20261215

[![Bounty](https://make.fun/badge/u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192.svg)](https://make.fun/bounty/u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192)
[![Rank](https://make.fun/badge/u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192/Ktktkte/alarm5am-20261215/rank.svg)](https://make.fun/bounty/u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192)
[![Reward](https://make.fun/badge/u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192/Ktktkte/alarm5am-20261215/reward.svg)](https://make.fun/bounty/u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192)

Entry for the make.fun bounty "The 5 A.M. Alarm Clock Text-Off": a tiny
program that writes one funny line — a 5 A.M. text from an alarm clock to its
owner — to `entry.txt`.

## The line

> Good morning! Your alarm clock here: it's 5 A.M., I told the sunrise you'd be awake, so please don't make me a liar.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
```

This writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (falling back to
`/output` when the variable is unset). No dependencies; requires Node.js 22+.

Bounty: https://make.fun/c/u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192
