export interface PptRefChip {
  docFile: string;
  slideNum: number;
  label: string;
}

export function parsePptRefChips(pptRef?: string, _chapterId?: string): PptRefChip[] {
  if (!pptRef || !pptRef.trim()) return [];
  return [];
}
