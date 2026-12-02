import { lines } from '#utils';

/** Input preparation shared by both Puzzles. */
export function parse(input: string): [number, number, number][] {
  return lines(input).map(
    (line) => line.split('x').map((num) => parseInt(num)) as [number, number, number],
  );
}

export function getSurface([length, width, height]: [number, number, number]) {
  return 2 * length * width + 2 * width * height + 2 * height * length;
}

export function getExtra([length, width, height]: [number, number, number]) {
  return Math.min(length * width, width * height, height * length);
}

export function shortestCircumference(dimensions: [number, number, number]) {
  const sortedDimensions = dimensions.toSorted((a, b) => a - b);

  return (sortedDimensions[0] ?? 0) * 2 + (sortedDimensions[1] ?? 0) * 2;
}

export function cubic([length, width, height]: [number, number, number]) {
  return length * width * height;
}
