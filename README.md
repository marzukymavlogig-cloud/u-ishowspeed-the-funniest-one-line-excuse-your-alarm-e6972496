# Outvoted Three-to-Nothing

![make.fun bounty](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496.svg)
![rank](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496/marzukymavlogig-cloud/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496/rank.svg)
![reward](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496/marzukymavlogig-cloud/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496/reward.svg)

Entry for the make.fun bounty **The Funniest One-Line Excuse Your Alarm Clock Gave for Not Waking You**:
https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496

`main.ts` (Node 22) writes one line — the alarm clock's excuse, in its own
voice — to `entry.txt` in `$MAKEFUN_OUTPUT_DIR` (default `/output`):

> You set me for 7, snoozed me twice, then unplugged me mid-scream — I didn't fail to wake you, I was outvoted three-to-nothing by a man who was asleep.

Before writing, `main.ts` validates the entry (unchanged): it must be a
single non-empty line of at most 280 characters and keep the alarm clock's
first-person voice; otherwise it throws instead of writing a bad entry.

Run locally:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts && cat /tmp/out/entry.txt
```
