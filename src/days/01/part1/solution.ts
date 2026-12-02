import { nextFloor, parse } from '../shared.ts';

export default function solve(input: string): string | number {
  const data = parse(input);

  let floor = 0;

  data.forEach((step) => {
    floor = nextFloor(floor, step);
  });

  return floor;
}
