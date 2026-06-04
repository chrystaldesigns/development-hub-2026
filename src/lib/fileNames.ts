import type { AssessmentItem, DocumentType, ProjectInput } from '../types';

const typeCode: Record<DocumentType, string> = {
  'ovw-im': 'ovw-im',
  'act-book-flashcards-kc': 'act',
  'act-scenario': 'act',
  asg: 'asg',
  'asm-quiz': 'asm',
  dis: 'dis',
  prj: 'prj',
  rubric: 'rubric',
  'learning-plan': 'learning-plan'
};

function slug(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 34);
}

export function moduleSlug(project: ProjectInput) {
  const course = slug(project.courseNumber || 'course');
  const mod = `m${String(project.moduleNumber || '01').padStart(2, '0')}`;
  return `${course}-${mod}`;
}

export function fileNameFor(project: ProjectInput, item: AssessmentItem | { type: DocumentType; number?: string; title: string; initials?: string }) {
  const prefix = moduleSlug(project);
  const code = typeCode[item.type];
  if (item.type === 'ovw-im') return `${prefix}-ovw-im-final.docx`;
  const number = item.number ? String(item.number).padStart(2, '0') : '01';
  const title = slug(item.title || 'item');
  const initials = slug(item.initials || 'final');
  return `${prefix}-${code}${number}-${title}-${initials}.docx`;
}
