import { mutatePosition, parse, pointToKey, type Point } from '../shared.ts';

export default function solve(input: string): string | number {
  const data = parse(input);

  const visittedLocations = new Set();

  const currentPosition: Point = [0, 0];
  visittedLocations.add(pointToKey(currentPosition));

  data.forEach((direction) => {
    mutatePosition(currentPosition, direction);
    visittedLocations.add(pointToKey(currentPosition));
  });

  return visittedLocations.size;
}
