import { useEffect, useState } from 'react';
import { BookOpenCheck, Database } from 'lucide-react';
import { firestoreEnabled } from '../services/firebase';

export function Header() {
  const [time, setTime] = useState('');
  useEffect(() => {
    const update = () => setTime(new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/New_York', hour: 'numeric', minute: 'numeric', second: 'numeric', hour12: true, timeZoneName: 'short'
    }).format(new Date()));
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);
  return (
    <header className="header">
      <div className="header-inner">
        <div>
          <div className="badge-row">
            <span className="badge">Academic Development Suite</span>
            <span className="live"><span className="live-dot" />{firestoreEnabled ? 'Firestore Active' : 'Local Draft Mode'}</span>
          </div>
          <h1><BookOpenCheck size={28} /> Development Hub</h1>
          <p className="subtitle">FSCJ Course Development, SME Document Drafting, and QM Alignment Workspace</p>
        </div>
        <div className="clock-card">
          <span className="clock-label">System Clock (Eastern)</span>
          <strong>{time || 'Loading...'}</strong>
          <div style={{ display: 'flex', gap: '.35rem', alignItems: 'center', marginTop: '.2rem', color: '#EAD8B7' }}>
            <Database size={13} /> <span>{firestoreEnabled ? 'Cloud project connected' : 'Add .env.local for Firebase'}</span>
          </div>
        </div>
      </div>
    </header>
  );
}
