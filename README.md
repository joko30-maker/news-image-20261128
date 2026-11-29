[![make.fun · news-image-20261128](https://make.fun/badge/news-image-20261128.svg)](https://make.fun/bounty/news-image-20261128?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)
[![rank](https://make.fun/badge/news-image-20261128/joko30-maker/news-image-20261128/rank.svg)](https://make.fun/bounty/news-image-20261128/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)
[![reward](https://make.fun/badge/news-image-20261128/joko30-maker/news-image-20261128/reward.svg)](https://make.fun/bounty/news-image-20261128?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)

# The World Today — Saturday 28 November 2026

Entry for the make.fun bounty **news-image-20261128**: sum up one day of world
news in a single image.

`entry.png` is a newspaper front page for **Saturday 28 November 2026**,
built after that Saturday had ended in every time zone. It carries 31 stories
— a lead, two side stories, twenty grid stories, three sport stories and five
one-line briefs — spanning the Mideast, Europe, Asia, East Asia, South Asia,
Africa, North America, Latin America and the Pacific, across war, politics,
migration, disaster, economy, finance, technology, sport and culture. This is
the final edition: it supersedes the v1 entry (17 stories, 6 regions)
submitted on 29 November.

Every story was verified against the text of its source article (Reuters,
AP, RFE/RL, Xinhua, AAP and official results listings): the event happened on
Saturday 28 November 2026, or was first reported that day. Items that failed
that check — however prominent they looked in feeds — were left out.

## How it runs

The entry program is `main.ts` (Node, standard library only, no network). It
copies the shipped `entry.png` to the harness output directory
(`MAKEFUN_OUTPUT_DIR`, default `/output`) and prints the image's size and
dimensions. Running it any number of times produces byte-identical output.
