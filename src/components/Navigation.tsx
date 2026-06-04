import { FileText, ClipboardCheck, Settings2 } from 'lucide-react';

interface Props { active: string; setActive: (tab: string) => void; count: number; }
export function Navigation({ active, setActive, count }: Props) {
  const tabs = [
    { id: 'builder', label: 'Module Builder', icon: Settings2 },
    { id: 'documents', label: `Generated Documents (${count})`, icon: FileText },
    { id: 'qm', label: 'QM Review', icon: ClipboardCheck }
  ];
  return (
    <nav className="nav">
      <div className="nav-inner">
        {tabs.map(t => {
          const Icon = t.icon;
          return <button key={t.id} className={active === t.id ? 'active' : ''} onClick={() => setActive(t.id)}><Icon size={15} /> {t.label}</button>;
        })}
      </div>
    </nav>
  );
}
