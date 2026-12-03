import { parse } from '../shared.ts';

const BAD_WORD_REGEX = new RegExp(/^(?=.*(\w{2}).*\1)(?=.*(\w)\w\2)[\w]+$/gm);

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
