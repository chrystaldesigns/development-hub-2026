export type DocumentType =
  | 'ovw-im'
  | 'act-book-flashcards-kc'
  | 'act-scenario'
  | 'asg'
  | 'asm-quiz'
  | 'dis'
  | 'prj'
  | 'rubric'
  | 'learning-plan';

export interface ResourceItem {
  id: string;
  resourceType: string;
  title: string;
  authorPublisher: string;
  date: string;
  url: string;
  contactHours: string;
}

export interface AssessmentItem {
  id: string;
  type: DocumentType;
  number: string;
  title: string;
  initials: string;
  totalPoints: string;
  details: string;
}

export interface ProjectInput {
  id?: string;
  courseNumber: string;
  courseTitle: string;
  courseLevel: string;
  moduleNumber: string;
  moduleTitle: string;
  courseSubject: string;
  programTitle: string;
  clos: string;
  mlos: string;
  moduleContent: string;
  resources: ResourceItem[];
  assessments: AssessmentItem[];
  createdAt?: string;
  updatedAt?: string;
}

export interface GeneratedDocument {
  id: string;
  type: DocumentType;
  title: string;
  filename: string;
  qmStandards: string[];
  qmStatus: 'Meets' | 'Review Needed';
  content: string;
}
