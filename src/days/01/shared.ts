import { chars } from '#utils';

/** Input preparation shared by both Puzzles. */
export function parse(input: string): string[] {
  return chars(input);
}

export function nextFloor(currentFloor: number, step: string) {
  if (step === '(') {
    currentFloor++;
  }

  if (step === ')') {
    currentFloor--;
  }

  return currentFloor;
}
