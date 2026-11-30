import { calculateReadingTime } from './reading-time';
import * as utils from './index';

const repeatWords = (count: number): string => Array.from({ length: count }, () => 'word').join(' ');

describe('calculateReadingTime', () => {
  it('[QP-SMTURBO-10-1] returns 3 for a 450-word body', () => {
    const body = repeatWords(450);

    expect(calculateReadingTime(body)).toBe(3);
  });

  it('[QP-SMTURBO-10-2] returns 1 for a body of exactly 200 words', () => {
    const body = repeatWords(200);

    expect(calculateReadingTime(body)).toBe(1);
  });

  it('[QP-SMTURBO-10-3] returns 2 for a body of 201 words', () => {
    const body = repeatWords(201);

    expect(calculateReadingTime(body)).toBe(2);
  });

  it('[QP-SMTURBO-10-4] returns 1 for a body with a single word', () => {
    expect(calculateReadingTime('hello')).toBe(1);
  });

  it('[QP-SMTURBO-10-5] returns 0 for an empty body', () => {
    expect(calculateReadingTime('')).toBe(0);
  });

  it('[QP-SMTURBO-10-6] returns 0 for a whitespace-only body', () => {
    expect(calculateReadingTime('  ')).toBe(0);
  });

  it('[QP-SMTURBO-10-7] counts words separated by mixed whitespace runs', () => {
    const separators = [' ', '\t', '\n', '   ', '\r\n', ' \t\n '];
    const words = Array.from({ length: 201 }, () => 'word');
    const body = words.reduce(
      (text, word, index) => (index === 0 ? word : `${text}${separators[index % separators.length]}${word}`),
      '',
    );

    expect(calculateReadingTime(body)).toBe(2);
  });

  it('[QP-SMTURBO-10-8] is callable from other server code and returns the whole-minute value', () => {
    const body = repeatWords(450);

    expect(utils.calculateReadingTime(body)).toBe(3);
  });
});
