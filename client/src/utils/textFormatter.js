const DEFAULT_MAX_DESCRIPTION_LENGTH = 100;

/**
 * Normalizes whitespace and truncates a description so it never exceeds maxLength characters.
 */
export function truncateDescription(
  text = "",
  maxLength = DEFAULT_MAX_DESCRIPTION_LENGTH
) {
  const normalized = text.replace(/\s+/g, " ").trim();

  if (normalized.length <= maxLength) {
    return normalized;
  }

  return `${normalized.slice(0, maxLength - 3).trimEnd()}...`;
}

/**
 * Appends a tag to the current search query if it is not already included.
 */
export function appendKeyword(currentQuery, tag) {
  const existingTokens = currentQuery
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  if (existingTokens.includes(tag)) {
    return currentQuery;
  }

  return [...existingTokens, tag].join(" ");
}
