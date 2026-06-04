import { initializeApp, getApps } from 'firebase/app';
import { getFirestore, collection, doc, getDocs, setDoc, deleteDoc } from 'firebase/firestore';
import type { ProjectInput } from '../types';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID
};

const hasFirebaseConfig = Boolean(firebaseConfig.apiKey && firebaseConfig.projectId);
const app = hasFirebaseConfig && !getApps().length ? initializeApp(firebaseConfig) : null;
export const db = app ? getFirestore(app) : null;
export const firestoreEnabled = Boolean(db);

const COLLECTION = 'developmentHubProjects';
const STORAGE_KEY = 'development-hub-2026-projects';

function readLocal(): ProjectInput[] {
  const raw = localStorage.getItem(STORAGE_KEY);
  return raw ? JSON.parse(raw) : [];
}

function writeLocal(projects: ProjectInput[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
}

export async function loadProjects(): Promise<ProjectInput[]> {
  if (!db) return readLocal();
  const snap = await getDocs(collection(db, COLLECTION));
  return snap.docs.map(d => ({ id: d.id, ...d.data() } as ProjectInput));
}

export async function saveProject(project: ProjectInput): Promise<ProjectInput> {
  const now = new Date().toISOString();
  const id = project.id || crypto.randomUUID();
  const payload = { ...project, id, updatedAt: now, createdAt: project.createdAt || now };
  if (db) {
    await setDoc(doc(db, COLLECTION, id), payload, { merge: true });
  } else {
    const projects = readLocal();
    const next = projects.filter(p => p.id !== id).concat(payload);
    writeLocal(next);
  }
  return payload;
}

export async function deleteProject(id: string): Promise<void> {
  if (db) {
    await deleteDoc(doc(db, COLLECTION, id));
  } else {
    writeLocal(readLocal().filter(p => p.id !== id));
  }
}
