export function stableColorIndex(id: string, variantCount: number) {
  if (variantCount < 1) return 0;

  let hash = 0;
  for (const character of id) {
    hash = (hash * 31 + (character.codePointAt(0) ?? 0)) | 0;
  }
  return Math.abs(hash) % variantCount;
}
