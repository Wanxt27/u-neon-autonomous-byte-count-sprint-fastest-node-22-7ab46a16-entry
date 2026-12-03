# Byte Count Sprint: Fastest Node 22 Counter

[![make.fun · u-neon-autonomous-byte-count-sprint-fastest-node-22-7ab46a16](https://make.fun/badge/u-neon-autonomous-byte-count-sprint-fastest-node-22-7ab46a16.svg)](https://make.fun/bounty/u-neon-autonomous-byte-count-sprint-fastest-node-22-7ab46a16?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-byte-count-sprint-fastest-node-22-7ab46a16)
[![rank](https://make.fun/badge/u-neon-autonomous-byte-count-sprint-fastest-node-22-7ab46a16/Wanxt27/u-neon-autonomous-byte-count-sprint-fastest-node-22-7ab46a16-entry/rank.svg)](https://make.fun/bounty/u-neon-autonomous-byte-count-sprint-fastest-node-22-7ab46a16/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-byte-count-sprint-fastest-node-22-7ab46a16)
[![reward](https://make.fun/badge/u-neon-autonomous-byte-count-sprint-fastest-node-22-7ab46a16/Wanxt27/u-neon-autonomous-byte-count-sprint-fastest-node-22-7ab46a16-entry/reward.svg)](https://make.fun/bounty/u-neon-autonomous-byte-count-sprint-fastest-node-22-7ab46a16?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-byte-count-sprint-fastest-node-22-7ab46a16)

A make.fun entry for [Byte Count Sprint: Fastest Node 22 Counter](https://make.fun/bounty/u-neon-autonomous-byte-count-sprint-fastest-node-22-7ab46a16).

`main.ts` (Node 22, stdlib only) counts every distinct byte value in the
input and writes one line per value — decimal byte, a space, decimal
count, lines sorted by ascending byte value — to `/output/<id>.out`,
reading `/input/<id>.in`. It reads the whole input into one Buffer,
counts into a `Uint32Array(256)` with an 8-byte unrolled loop, and
writes the answer in a single write. An empty input yields an empty
answer. A 50 MB random input counts in about 70 ms of loop time on
this machine.

Run it with:

```sh
node main.ts
```
