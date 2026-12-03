import { mutatePosition, parse, pointToKey, type Point } from '../shared.ts';

export default function solve(input: string): string | number {
  const data = parse(input);

  const visittedLocations = new Set();

  const santaPosition: Point = [0, 0];
  const roboSantaPosition: Point = [0, 0];

  visittedLocations.add(pointToKey(santaPosition));
  visittedLocations.add(pointToKey(roboSantaPosition));

  data.forEach((direction, index) => {
    const position = index % 2 ? santaPosition : roboSantaPosition;

    mutatePosition(position, direction);
    visittedLocations.add(pointToKey(position));
  });

  return visittedLocations.size;
}
