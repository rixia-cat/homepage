const JAPANESE_CHARACTERS_PER_MINUTE = 500;
const WORDS_PER_MINUTE = 200;

export function readingTimeMinutes(markdown: string) {
  const text = markdown
    .replace(/```[\s\S]*?```/g, "")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/!?(?:\[[^\]]*\]\([^)]*\))/g, "")
    .replace(/[#>*_~|-]/g, " ")
    .trim();
  const japaneseCharacters = (text.match(/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/gu) ?? []).length;
  const words = text
    .replace(/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/gu, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.ceil(japaneseCharacters / JAPANESE_CHARACTERS_PER_MINUTE + words / WORDS_PER_MINUTE));
}
