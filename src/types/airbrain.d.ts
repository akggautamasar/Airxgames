export type EvidenceLevel = 'strong' | 'moderate' | 'preliminary' | 'mixed' | 'insufficient' | 'task_specific';
export type DifficultyMode = 'beginner' | 'intermediate' | 'advanced' | 'expert' | 'custom';

export interface GameDefinition {
  id: number;
  slug: string;
  title: string;
  category: string;
  engine: string;
  config: Record<string, unknown>;
  evidence: EvidenceLevel;
  evidenceNote: string;
  instructions: string;
}

export interface FSRSCard {
  id: string;
  front: string;
  back: string;
  deck: string;
  stability: number;
  difficulty: number;
  reps: number;
  lapses: number;
  leitnerBox: number;
  state: 'new' | 'learning' | 'review' | 'relearning';
  dueAt: number;
  lastReviewedAt: number | null;
}
