import type { DocumentType } from '../types';

export const qmMap: Record<DocumentType, string[]> = {
  'ovw-im': ['SRS 1.2', 'SRS 2.3', 'SRS 4.1', 'SRS 4.2', 'SRS 4.3', 'SRS 4.4', 'SRS 4.5'],
  'act-book-flashcards-kc': ['SRS 2.1', 'SRS 2.2', 'SRS 5.1', 'SRS 5.2', 'SRS 5.3', 'SRS 8.3'],
  'act-scenario': ['SRS 2.1', 'SRS 3.5', 'SRS 5.1', 'SRS 5.2', 'SRS 5.3'],
  asg: ['SRS 2.1', 'SRS 3.2', 'SRS 3.3', 'SRS 3.4', 'SRS 3.5', 'SRS 3.6'],
  'asm-quiz': ['SRS 2.1', 'SRS 3.2', 'SRS 3.3', 'SRS 3.4', 'SRS 3.5'],
  dis: ['SRS 2.1', 'SRS 5.2', 'SRS 5.3', 'SRS 5.4'],
  prj: ['SRS 2.1', 'SRS 3.2', 'SRS 3.3', 'SRS 3.4', 'SRS 5.2'],
  rubric: ['SRS 3.2', 'SRS 3.3'],
  'learning-plan': ['SRS 1.2', 'SRS 2.3', 'SRS 3.1']
};

export function qmChecklist(type: DocumentType) {
  return qmMap[type] || [];
}
