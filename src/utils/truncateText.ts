export const truncateText = (text: string, limit: number): { text: string; truncated: boolean } => {
  if (text.length <= limit) return { text, truncated: false };
  return { text: text.slice(0, limit).trimEnd(), truncated: true };
};
