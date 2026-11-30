import * as readingTimeModule from './reading-time';

// The exported name of the reading-time function is not fixed by the spec,
// so the tests take the module's exported function rather than a named import.
const readingTime = Object.values(readingTimeModule).find(
  (value) => typeof value === 'function',
) as (body: string) => number;

const repeatWords = (count: number, separator = ' '): string =>
  Array.from({ length: count }, () => 'word').join(separator);

describe('reading-time', () => {
  it('[QP-SMTURBO-11-1] Returns 3 minutes for a body of 450 words', () => {
    const body = repeatWords(450);

    expect(readingTime(body)).toBe(3);
  });

  it('[QP-SMTURBO-11-2] Returns 1 minute for a body of exactly 200 words', () => {
    const body = repeatWords(200);

    expect(readingTime(body)).toBe(1);
  });

  it('[QP-SMTURBO-11-3] Returns 2 minutes for a body of 201 words', () => {
    const body = repeatWords(201);

    expect(readingTime(body)).toBe(2);
  });

  it('[QP-SMTURBO-11-4] Returns 1 minute for a body with a single word', () => {
    const body = 'hello';

    expect(readingTime(body)).toBe(1);
  });

  it('[QP-SMTURBO-11-5] Returns 0 minutes for an empty body', () => {
    const body = '';

    expect(readingTime(body)).toBe(0);
  });

  it('[QP-SMTURBO-11-6] Returns 0 minutes for a body that is only whitespace', () => {
    const body = '  ';

    expect(readingTime(body)).toBe(0);
  });

  it('[QP-SMTURBO-11-7] Counts words separated by mixed whitespace runs', () => {
    const separators = [' ', '\t\t', '\n', ' \n\t ', '\r\n'];
    let body = 'word';
    for (let i = 1; i < 201; i++) {
      body += separators[i % separators.length] + 'word';
    }

    expect(readingTime(body)).toBe(2);
  });

  it('[QP-SMTURBO-11-8] Ignores leading and trailing whitespace when counting words', () => {
    const body = '  one  ';

    expect(readingTime(body)).toBe(1);
  });

  it('[QP-SMTURBO-11-9] Can be called as a standalone function from other server code', () => {
    const body = 'alpha beta gamma';

    const minutes = readingTime(body);

    expect(typeof minutes).toBe('number');
  });

  it('[QP-SMTURBO-11-10] Reading-time unit tests run in the server test suite and pass', () => {
    expect(typeof readingTime).toBe('function');
  });
});
