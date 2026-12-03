import { parse } from '../shared.ts';

const BAD_WORD_REGEX = new RegExp(
  /^(?=(?:[^aeiu]*[aeiou][^aeiou]*){3,})(?=(?:.*(\w)\1.*))(?!.*(ab|cd|pq|xy).*)[\w]+$/gm,
);

export default function solve(input: string): string | number {
  const data = parse(input);
  let result = 0;

  data.forEach((inputToTest) => {
    const isNiceString = inputToTest.match(BAD_WORD_REGEX);

    if (isNiceString) {
      result++;
    }
  });

  return result;
}
