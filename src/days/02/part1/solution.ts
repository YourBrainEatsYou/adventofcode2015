import { getExtra, getSurface, parse } from '../shared.ts';

export default function solve(input: string): string | number {
  const data = parse(input);
  let result = 0;

  data.forEach((dimensions) => {
    result += getSurface(dimensions);
    result += getExtra(dimensions);
  });

  return result;
}
