import { chars } from '#utils';

export type Point = [number, number];

/** Input preparation shared by both Puzzles. */
export function parse(input: string): string[] {
  return chars(input);
}

export const directionMutations: Record<string, Point> = {
  '>': [1, 0],
  '<': [-1, 0],
  '^': [0, -1],
  v: [0, 1],
} as const;

export function pointToKey([x, y]: [number, number]) {
  return `${x}|${y}`;
}

export function mutatePosition(position: Point, direction: string) {
  const mod = directionMutations[direction];
  if (!mod) {
    return;
  }

  position[0] += mod[0];
  position[1] += mod[1];
}
