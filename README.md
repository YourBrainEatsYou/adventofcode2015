# 🎄 Advent of Code · TypeScript template

![](https://img.shields.io/badge/day%20📅-24-blue)
![](https://img.shields.io/badge/days%20completed-5-red)
![](https://img.shields.io/badge/stars%20⭐-10-yellow)

## 🕹️ Commands

| Command                             | What it does                                      |
| ----------------------------------- | ------------------------------------------------- |
| `pnpm init-day 3`                   | Scaffold Day 3 and download its Input             |
| `pnpm init-day 3 --shared`          | Same, plus a `shared.ts` both Puzzles import from |
| `pnpm example 3 1 42`               | Add an Example to Day 3 Puzzle 1 (paste, Ctrl-D)  |
| `pnpm example 3 1 42 -i abc`        | Same, Example given inline                        |
| `pnpm example 3 shared 42 99`       | Example for both Puzzles, with both answers       |
| `pnpm solve`                        | Run every Day, with a timing summary              |
| `pnpm solve 3` / `pnpm solve 3 1`   | Run Day 3 / only Puzzle 1 of Day 3                |
| `pnpm solve 3 1 --example`          | Run against the Examples instead of the Input     |
| `pnpm test [day] [part]`            | Check Examples (and recorded answers) with vitest |
| `pnpm watch 3 1`                    | Same as `pnpm test 3 1 --watch`                   |
| `pnpm readme`                       | Regenerate the Day log below                      |
| `pnpm typecheck`                    | Type-check with tsc                               |
| `pnpm lint` / `pnpm lint:fix`       | Lint with oxlint                                  |
| `pnpm format` / `pnpm format:check` | Format with oxfmt                                 |

## 📁 Layout

```
src/days/03/input.txt             personal Input (gitignored, auto-downloaded)
src/days/03/shared.ts             optional (init-day --shared): code shared by both Puzzles
src/days/03/part1/solution.ts     export default function solve(input)
src/days/03/example.txt           shared Example: counts for both Puzzles
src/days/03/part1/example.answer.txt   its answer for Puzzle 1 (part2/ has Puzzle 2's)
src/days/03/part1/example2.txt    Example for Puzzle 1 only (a Puzzle's own wins on a name clash)
src/days/03/part1/example2.answer.txt  … each example<suffix>.txt paired with example<suffix>.answer.txt
src/days/03/part1/answer.txt      optional: real answer once AoC accepted it (gitignored)
```

Shared code is imported through aliases (`package.json` → `imports`), not relative paths:

```ts
import { ensureInput } from '#lib/aoc.ts';
import { lines, grid } from '#utils';
```

## 🌋 Challenges

<!-- days:start -->

### [Day 1: Not Quite Lisp](https://adventofcode.com/2015/day/1)

```zsh
pnpm solve 1
```

| Puzzle | Time    |
| ------ | ------- |
| 1      | 0.21 ms |
| 2      | 0.11 ms |

### [Day 2: I Was Told There Would Be No Math](https://adventofcode.com/2015/day/2)

```zsh
pnpm solve 2
```

| Puzzle | Time    |
| ------ | ------- |
| 1      | 0.24 ms |
| 2      | 0.32 ms |

### [Day 3: Perfectly Spherical Houses in a Vacuum](https://adventofcode.com/2015/day/3)

```zsh
pnpm solve 3
```

| Puzzle | Time    |
| ------ | ------- |
| 1      | 0.95 ms |
| 2      | 1.01 ms |

### [Day 4: The Ideal Stocking Stuffer](https://adventofcode.com/2015/day/4)

```zsh
pnpm solve 4
```

| Puzzle | Time     |
| ------ | -------- |
| 1      | 170.8 ms |
| 2      | 7.74 s   |

### [Day 5: Doesn&apos;t He Have Intern-Elves For This?](https://adventofcode.com/2015/day/5)

```zsh
pnpm solve 5
```

| Puzzle | Time    |
| ------ | ------- |
| 1      | 0.47 ms |
| 2      | 0.66 ms |

<!-- days:end -->
