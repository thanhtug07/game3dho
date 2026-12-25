// ============================================================================
// lib/answers.ts
// Tính điểm kết thúc dựa trên hash SHA-256 (không lưu đáp án dạng plain text).
// ============================================================================

export type AnswerChoice = 'A' | 'B' | 'C';

export interface PlayerAnswers {
  q1?: AnswerChoice;
  q2?: AnswerChoice;
  q3?: AnswerChoice;
}

// Hash SHA-256 cho từng đáp án độc lập
const Q1_HASH = 'df7e70e5021544f4834bbee64a9e3789febc4be81470df629cad6ddb03320a5c';
const Q2_HASH = 'df7e70e5021544f4834bbee64a9e3789febc4be81470df629cad6ddb03320a5c';
const Q3_HASH = 'df7e70e5021544f4834bbee64a9e3789febc4be81470df629cad6ddb03320a5c';
const SUSPECT_HASH = '8662203314894f22d31a3a96ed75d7acfdfd221da89226a3a687e3c4bf6e5986';

async function sha256Hex(text: string): Promise<string> {
  const data = new TextEncoder().encode(text);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export async function evaluateAnswers(answers: PlayerAnswers): Promise<number> {
  let score = 0;
  if (answers.q1 && (await sha256Hex(answers.q1)) === Q1_HASH) score++;
  if (answers.q2 && (await sha256Hex(answers.q2)) === Q2_HASH) score++;
  if (answers.q3 && (await sha256Hex(answers.q3)) === Q3_HASH) score++;
  return score;
}

export async function checkSuspect(id: string): Promise<boolean> {
  return (await sha256Hex(id)) === SUSPECT_HASH;
}
