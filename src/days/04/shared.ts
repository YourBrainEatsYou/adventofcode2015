import { createHash } from 'node:crypto';

export function findSaltForPrefix(input: string, prefix: string) {
  let hash = '';
  let salt = 0;

  while (hash.slice(0, prefix.length) !== prefix) {
    salt++;

    hash = createHash('md5').update(`${input}${salt}`).digest('hex').toString();
  }

  return salt;
}
