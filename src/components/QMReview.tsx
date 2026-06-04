import { ClipboardCheck } from 'lucide-react';
import type { GeneratedDocument } from '../types';

interface Props { documents: GeneratedDocument[]; }
export function QMReview({ documents }: Props) {
  const standards = Array.from(new Set(documents.flatMap(d => d.qmStandards))).sort();
  return (
    <section className="card">
      <div className="card-header"><div><h2 className="card-title"><ClipboardCheck size={16} /> QM Alignment Review</h2><p className="card-help">This screen identifies likely QM standards for the generated drafts. It is not a substitute for final ID review.</p></div></div>
      {!documents.length ? <div className="empty-state">Generate documents to populate QM alignment.</div> : (
        <div className="grid two">
          <div>
            <h3 className="card-title">Standards Identified</h3>
            {standards.map(s => <div className="resource-card" key={s}><strong>{s}</strong><p className="card-help">Mapped from selected document types. Verify wording, alignment, accessibility, citations, permissions, and grading details.</p></div>)}
          </div>
          <div>
            <h3 className="card-title">Document Checks</h3>
            {documents.map(d => <div className="resource-card" key={d.id}><strong>{d.title}</strong><div className="doc-meta">{d.qmStandards.map(s => <span className="pill" key={s}>{s}</span>)}</div><p className="card-help">Status: {d.qmStatus}. Final review should confirm learning objective alignment and course-specific accuracy.</p></div>)}
          </div>
        </div>
      )}
    </section>
  );
}
