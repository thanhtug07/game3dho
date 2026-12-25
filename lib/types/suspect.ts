// ============================================================================
// lib/types/suspect.ts
// Interface nghi phạm (không chứa trường boolean isCorrect).
// ============================================================================

export interface Suspect {
  id: string;
  name: string;
  age: number;
  gender: 'male' | 'female';
  occupation: string;
  relationship: string;
  alibi: string;
  criminalRecord: string | null;
  photoSeed: number;
}
