const WORDS_PER_MINUTE = 200;

/**
 * Estimate reading time in whole minutes for an article body.
 * Words are runs of non-whitespace characters. An empty or whitespace-only body returns 0;
 * otherwise the word count is divided by 200 and rounded up.
 */
export const estimateReadingTime = (body: string): number => {
  const trimmed = body.trim();

  if (trimmed.length === 0) {
    return 0;
  }

  const wordCount = trimmed.split(/\s+/).length;

  return Math.ceil(wordCount / WORDS_PER_MINUTE);
};
