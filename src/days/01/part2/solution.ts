import { nextFloor, parse } from '../shared.ts';

export default function solve(input: string): string | number {
  const data = parse(input);

  let floor = 0;
  let lastIndex = floor;

  for (const [index, step] of data.entries()) {
    floor = nextFloor(floor, step);

    if (floor < 0) {
      lastIndex = index;
      break;
    }
  }

  return lastIndex + 1;
}
