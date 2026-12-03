import { findSaltForPrefix } from '../shared.ts';

export default function solve(input: string): string | number {
  return findSaltForPrefix(input, '000000');
}
