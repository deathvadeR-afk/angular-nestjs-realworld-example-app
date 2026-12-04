const WORDS_PER_MINUTE = 200;

/**
 * Estimate the reading time of an article body in whole minutes.
 * Words are runs of non-whitespace characters. The word count is divided by
 * 200 words per minute and rounded up. Returns 0 when the body has no words.
 */
export const calculateReadingTime = (body: string): number => {
  const words = body.split(/\s+/).filter((word) => word.length > 0);

  if (words.length === 0) {
    return 0;
  }

  return Math.ceil(words.length / WORDS_PER_MINUTE);
};
