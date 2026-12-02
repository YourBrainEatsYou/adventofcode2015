import { cubic, parse, shortestCircumference } from '../shared.ts';

export default function solve(input: string): string | number {
  const data = parse(input);
  let result = 0;

  data.forEach((dimensions) => {
    result += shortestCircumference(dimensions);
    result += cubic(dimensions);
  });

  return result;
}
