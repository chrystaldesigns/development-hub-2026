import { Download, FileText } from 'lucide-react';
import type { GeneratedDocument } from '../types';
import { exportDocx } from '../lib/docxExport';

interface Props { documents: GeneratedDocument[]; selectedId?: string; setSelectedId: (id: string) => void; }
export function DocumentList({ documents, selectedId, setSelectedId }: Props) {
  if (!documents.length) return <div className="empty-state">No documents generated yet. Complete the Module Builder and select Generate Documents.</div>;
  const selected = documents.find(d => d.id === selectedId) || documents[0];
  return (
    <div className="grid two">
      <section className="card">
        <div className="card-header"><div><h2 className="card-title"><FileText size={16} /> Generated Document Queue</h2><p className="card-help">Instructional materials appear first, then module overview, then selected deliverables.</p></div></div>
        {documents.map(d => (
          <div className="doc-card" key={d.id}>
            <h3 style={{ margin: 0 }}>{d.title}</h3>
            <div className="doc-meta"><span className="pill">{d.filename}</span><span className={d.qmStatus === 'Meets' ? 'pill' : 'pill review'}>{d.qmStatus}</span></div>
            <div className="btn-row"><button className="btn secondary" onClick={() => setSelectedId(d.id)}>Preview</button><button className="btn" onClick={() => exportDocx(d)}><Download size={14} /> Export Word</button></div>
          </div>
        ))}
      </section>
      <section className="card">
        <div className="card-header"><div><h2 className="card-title">Preview</h2><p className="card-help">Review and copy content before exporting to Word.</p></div></div>
        <div className="doc-meta"><span className="pill">{selected.filename}</span></div>
        <pre className="preview">{selected.content}</pre>
      </section>
    </div>
  );
}
