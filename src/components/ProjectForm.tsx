import { Plus, Save, Sparkles, Trash2 } from 'lucide-react';
import type { AssessmentItem, DocumentType, ProjectInput, ResourceItem } from '../types';

interface Props {
  project: ProjectInput;
  setProject: (project: ProjectInput) => void;
  onGenerate: () => void;
  onSave: () => void;
}

const blankResource = (): ResourceItem => ({ id: crypto.randomUUID(), resourceType: 'textbook chapter', title: '', authorPublisher: '', date: '', url: 'NA', contactHours: '1.0' });
const blankAssessment = (): AssessmentItem => ({ id: crypto.randomUUID(), type: 'asg', number: '01', title: '', initials: 'final', totalPoints: '100', details: '' });

const documentTypes: { value: DocumentType; label: string }[] = [
  { value: 'act-book-flashcards-kc', label: 'Activity: Book + Flashcards + KC' },
  { value: 'act-scenario', label: 'Activity: Scenario' },
  { value: 'asg', label: 'Assignment' },
  { value: 'asm-quiz', label: 'Quiz/Test/Exam Formatter' },
  { value: 'dis', label: 'Discussion' },
  { value: 'prj', label: 'Project' },
  { value: 'rubric', label: 'Rubric' },
  { value: 'learning-plan', label: 'Learning Plan Description' }
];

export function ProjectForm({ project, setProject, onGenerate, onSave }: Props) {
  const update = (key: keyof ProjectInput, value: string) => setProject({ ...project, [key]: value });
  const updateResource = (id: string, key: keyof ResourceItem, value: string) => setProject({ ...project, resources: project.resources.map(r => r.id === id ? { ...r, [key]: value } : r) });
  const updateAssessment = (id: string, key: keyof AssessmentItem, value: string) => setProject({ ...project, assessments: project.assessments.map(a => a.id === id ? { ...a, [key]: value } : a) });

  return (
    <div className="grid two">
      <section className="card">
        <div className="card-header">
          <div>
            <h2 className="card-title">Course and Module Setup</h2>
            <p className="card-help">Enter the shared details once. The generators reuse this information across every document.</p>
          </div>
        </div>
        <div className="grid two">
          <div className="field"><label>Course Number</label><input value={project.courseNumber} onChange={e => update('courseNumber', e.target.value)} placeholder="HSA2322v2" /></div>
          <div className="field"><label>Course Level</label><select value={project.courseLevel} onChange={e => update('courseLevel', e.target.value)}><option>1000</option><option>2000</option><option>3000</option><option>4000</option></select></div>
        </div>
        <div className="field"><label>Course Title</label><input value={project.courseTitle} onChange={e => update('courseTitle', e.target.value)} placeholder="Health Care Delivery Systems" /></div>
        <div className="grid two">
          <div className="field"><label>Module Number</label><input value={project.moduleNumber} onChange={e => update('moduleNumber', e.target.value)} placeholder="01" /></div>
          <div className="field"><label>Module Title</label><input value={project.moduleTitle} onChange={e => update('moduleTitle', e.target.value)} placeholder="Public Health Infrastructure" /></div>
        </div>
        <div className="grid two">
          <div className="field"><label>Course Subject</label><input value={project.courseSubject} onChange={e => update('courseSubject', e.target.value)} placeholder="Health Administration" /></div>
          <div className="field"><label>Program Title</label><input value={project.programTitle} onChange={e => update('programTitle', e.target.value)} placeholder="Health Navigator" /></div>
        </div>
        <div className="field"><label>Course Learning Outcomes</label><textarea value={project.clos} onChange={e => update('clos', e.target.value)} placeholder="CLO 1. ..." /></div>
        <div className="field"><label>Module Learning Objectives</label><textarea value={project.mlos} onChange={e => update('mlos', e.target.value)} placeholder="MLO 1. ..." /></div>
        <div className="field"><label>Module Content / Topic Notes</label><textarea value={project.moduleContent} onChange={e => update('moduleContent', e.target.value)} placeholder="Paste SME notes, topic outline, required concepts, or source excerpts." /></div>
        <div className="btn-row"><button className="btn secondary" onClick={onSave}><Save size={15} /> Save Project</button><button className="btn" onClick={onGenerate}><Sparkles size={15} /> Generate Documents</button></div>
      </section>

      <section className="card">
        <div className="card-header">
          <div>
            <h2 className="card-title">Resources and Deliverables</h2>
            <p className="card-help">Instructional materials generate first, followed by the overview, then selected deliverables.</p>
          </div>
        </div>
        <h3 className="card-title">Instructional Materials</h3>
        {project.resources.map(r => (
          <div className="resource-card" key={r.id}>
            <div className="grid two">
              <div className="field"><label>Resource Type</label><input value={r.resourceType} onChange={e => updateResource(r.id, 'resourceType', e.target.value)} /></div>
              <div className="field"><label>Contact Hours</label><input value={r.contactHours} onChange={e => updateResource(r.id, 'contactHours', e.target.value)} /></div>
            </div>
            <div className="field"><label>Resource Title</label><input value={r.title} onChange={e => updateResource(r.id, 'title', e.target.value)} /></div>
            <div className="grid two">
              <div className="field"><label>Author or Publisher</label><input value={r.authorPublisher} onChange={e => updateResource(r.id, 'authorPublisher', e.target.value)} /></div>
              <div className="field"><label>Date</label><input value={r.date} onChange={e => updateResource(r.id, 'date', e.target.value)} placeholder="Month day, year" /></div>
            </div>
            <div className="field"><label>URL</label><input value={r.url} onChange={e => updateResource(r.id, 'url', e.target.value)} /></div>
            <button className="btn danger" onClick={() => setProject({ ...project, resources: project.resources.filter(x => x.id !== r.id) })}><Trash2 size={14} /> Remove Resource</button>
          </div>
        ))}
        <button className="btn warm" onClick={() => setProject({ ...project, resources: [...project.resources, blankResource()] })}><Plus size={15} /> Add Resource</button>

        <h3 className="card-title" style={{ marginTop: '1.2rem' }}>Activities, Assignments, and Assessments</h3>
        {project.assessments.map(a => (
          <div className="assessment-card" key={a.id}>
            <div className="grid three">
              <div className="field"><label>Type</label><select value={a.type} onChange={e => updateAssessment(a.id, 'type', e.target.value as DocumentType)}>{documentTypes.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}</select></div>
              <div className="field"><label>Item Number</label><input value={a.number} onChange={e => updateAssessment(a.id, 'number', e.target.value)} /></div>
              <div className="field"><label>Points</label><input value={a.totalPoints} onChange={e => updateAssessment(a.id, 'totalPoints', e.target.value)} /></div>
            </div>
            <div className="grid two">
              <div className="field"><label>Title</label><input value={a.title} onChange={e => updateAssessment(a.id, 'title', e.target.value)} /></div>
              <div className="field"><label>File Initials / Status</label><input value={a.initials} onChange={e => updateAssessment(a.id, 'initials', e.target.value)} placeholder="phi-final" /></div>
            </div>
            <div className="field"><label>Details</label><textarea value={a.details} onChange={e => updateAssessment(a.id, 'details', e.target.value)} placeholder="Paste assignment details, scenario topic, discussion focus, quiz notes, or rubric expectations." /></div>
            <button className="btn danger" onClick={() => setProject({ ...project, assessments: project.assessments.filter(x => x.id !== a.id) })}><Trash2 size={14} /> Remove Item</button>
          </div>
        ))}
        <button className="btn warm" onClick={() => setProject({ ...project, assessments: [...project.assessments, blankAssessment()] })}><Plus size={15} /> Add Deliverable</button>
      </section>
    </div>
  );
}
