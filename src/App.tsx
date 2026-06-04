import { useEffect, useMemo, useState } from 'react';
import { Header } from './components/Header';
import { Navigation } from './components/Navigation';
import { ProjectForm } from './components/ProjectForm';
import { DocumentList } from './components/DocumentList';
import { QMReview } from './components/QMReview';
import { generateDocuments } from './lib/generators';
import { loadProjects, saveProject } from './services/firebase';
import type { GeneratedDocument, ProjectInput } from './types';

const seedProject: ProjectInput = {
  courseNumber: 'hsa2322v2',
  courseTitle: '',
  courseLevel: '2000',
  moduleNumber: '01',
  moduleTitle: '',
  courseSubject: '',
  programTitle: '',
  clos: '',
  mlos: '',
  moduleContent: '',
  resources: [],
  assessments: []
};

function App() {
  const [activeTab, setActiveTab] = useState('builder');
  const [project, setProject] = useState<ProjectInput>(seedProject);
  const [documents, setDocuments] = useState<GeneratedDocument[]>([]);
  const [selectedDocId, setSelectedDocId] = useState<string | undefined>();
  const [status, setStatus] = useState('Ready');

  useEffect(() => {
    loadProjects().then(projects => {
      if (projects.length) setProject(projects.sort((a, b) => (b.updatedAt || '').localeCompare(a.updatedAt || ''))[0]);
    }).catch(() => setStatus('Local mode active. Add Firebase values when ready.'));
  }, []);

  const generatedCount = useMemo(() => documents.length, [documents]);

  const handleGenerate = () => {
    const next = generateDocuments(project);
    setDocuments(next);
    setSelectedDocId(next[0]?.id);
    setActiveTab('documents');
    setStatus(`${next.length} documents generated.`);
  };

  const handleSave = async () => {
    const saved = await saveProject(project);
    setProject(saved);
    setStatus('Project saved.');
  };

  return (
    <div className="app-shell">
      <Header />
      <Navigation active={activeTab} setActive={setActiveTab} count={generatedCount} />
      <main className="content">
        <div className="card" style={{ marginBottom: '1rem', background: '#F4F1ED' }}>
          <strong>Status:</strong> {status}
        </div>
        {activeTab === 'builder' && <ProjectForm project={project} setProject={setProject} onGenerate={handleGenerate} onSave={handleSave} />}
        {activeTab === 'documents' && <DocumentList documents={documents} selectedId={selectedDocId} setSelectedId={setSelectedDocId} />}
        {activeTab === 'qm' && <QMReview documents={documents} />}
      </main>
      <footer className="footer">
        <div className="footer-inner">
          <p><strong>Florida State College at Jacksonville • Development Hub</strong></p>
          <p>Instructional design drafting workspace for SME-facing Word documents, QM alignment, and course development support.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
