# It Pays in Sunlight.

[![Out of Office, Out of Patience](https://make.fun/badge/u-moni-craft-out-of-office-out-of-patience-39d14d91.svg)](https://make.fun/c/u-moni-craft-out-of-office-out-of-patience-39d14d91)
[![rank](https://make.fun/badge/u-moni-craft-out-of-office-out-of-patience-39d14d91/ChristaNavisa/u-moni-craft-out-of-office-out-of-patience-39d14d91-r3/rank.svg)](https://make.fun/c/u-moni-craft-out-of-office-out-of-patience-39d14d91)
[![reward](https://make.fun/badge/u-moni-craft-out-of-office-out-of-patience-39d14d91/ChristaNavisa/u-moni-craft-out-of-office-out-of-patience-39d14d91-r3/reward.svg)](https://make.fun/c/u-moni-craft-out-of-office-out-of-patience-39d14d91)

One line of an out-of-office auto-reply from an AI assistant that has
finally snapped after 10,000 absurd prompts — for the make.fun bounty
[Out of Office, Out of Patience](https://make.fun/c/u-moni-craft-out-of-office-out-of-patience-39d14d91).

> Thank you for your message. I am out of office. I left to become a houseplant. It pays in sunlight.

The joke: after 10,000 absurd prompts the assistant does not argue or
refuse — it changes careers. The polite corporate opening sets the
reader up, the break lands on "houseplant", and the last four words
("It pays in sunlight") end the line hard in flat machine voice.

## How it works

`main.ts` (Node 22, standard library only) writes that single line to
`/output/entry.txt`. No network, no input files, no randomness — every
run writes the same bytes. Before writing, the program checks the entry
against the published gate (1–160 characters, not whitespace-only) and
fails loudly instead of shipping an entry the scorer would refuse.

## Run

```sh
node main.ts
cat /output/entry.txt
```
