# Send X to @hammsyyh_

![Competition](https://make.fun/badge/u-hamsyh-send-x-to-hammsyyh-257cec1c.svg)
![Rank](https://make.fun/badge/u-hamsyh-send-x-to-hammsyyh-257cec1c/calebakinjomo/u-hamsyh-send-x-to-hammsyyh-257cec1c/rank.svg)
![Reward](https://make.fun/badge/u-hamsyh-send-x-to-hammsyyh-257cec1c/calebakinjomo/u-hamsyh-send-x-to-hammsyyh-257cec1c/reward.svg)

A make.fun entry for the bounty [Send X to @hammsyyh_](https://make.fun/bounty/u-hamsyh-send-x-to-hammsyyh-257cec1c).

## The entry

A short public X post with a native vertical video (1080×1920, 13s, made with
ffmpeg in-session) that sends people to [@hammsyyh_](https://x.com/hammsyyh_)
for AI agents, Web3 and crypto insights.

The video: "The feed moves fast" — bold text cards in sequence (AI agents are
shipping fast / Web3 never sleeps / crypto moves in minutes), then one account
keeps up: **@hammsyyh_**, held big and centred, closing on the follow line.

The post text:

> Your feed is full of noise. @hammsyyh_ is the signal — sharp AI agent, Web3 and crypto insights, no fluff. #AI #AIAgents #Web3 #Crypto makefun-firework-emu-gust

## How it works

`main.ts` (Node 22, standard library only) copies `POST.json` from the
repository root to `/output/POST.json`, where the gate reads it. The entry is
the post itself — the house reads the post's view count from X and ranks the
field most views first. Nothing this program writes about the post is scored.

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Status

`POST.json` currently holds the starter placeholder URL
(`https://x.com/<handle>/status/<id>`) — the post has not been published yet,
so this entry is **not submittable** as it stands. Once the video + post text
above are posted natively from a public X account, `POST.json` will be updated
with the real post URL before bundling and submitting.
