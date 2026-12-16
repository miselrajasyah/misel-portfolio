import { firebaseConfig, adminEmail, firebaseSdkVersion, isFirebaseConfigured } from '../config.js';
import { setRemote } from './store.js';

let api = null;
let loading = null;
const unsubs = [];
const COLS = ['missions', 'awards', 'copyrights', 'photos', 'videos', 'publications'];

export const cmsConfigured = () => isFirebaseConfigured();
export const cmsReady = () => Boolean(api);

export const loadFirebase = () => {
  if (api) return Promise.resolve(api);
  if (!isFirebaseConfigured()) return Promise.resolve(null);
  if (loading) return loading;
  const base = `https://www.gstatic.com/firebasejs/${firebaseSdkVersion}/`;
  loading = Promise.all([
    import(`${base}firebase-app.js`),
    import(`${base}firebase-firestore.js`),
    import(`${base}firebase-auth.js`),
    import(`${base}firebase-storage.js`)
  ]).then(([appM, fs, au, st]) => {
    const app = appM.initializeApp(firebaseConfig);
    api = { app, fs, au, st, db: fs.getFirestore(app), auth: au.getAuth(app), storage: st.getStorage(app) };
    return api;
  }).catch(() => { loading = null; return null; });
  return loading;
};

export const subscribeAll = async () => {
  const a = await loadFirebase();
  if (!a) return false;
  unsubs.splice(0).forEach((u) => u());
  COLS.forEach((name) => {
    const u = a.fs.onSnapshot(a.fs.collection(a.db, name), (snap) => {
      setRemote(name, snap.docs.map((d) => ({ ...d.data(), docId: d.id })));
    }, () => setRemote(name, []));
    unsubs.push(u);
  });
  return true;
};

export const watchAuth = async (cb) => {
  const a = await loadFirebase();
  if (!a) return () => {};
  return a.au.onAuthStateChanged(a.auth, (u) => cb(u && u.email === adminEmail ? u : u ? { denied: true, email: u.email } : null));
};

export const signIn = async (email, pass) => {
  const a = await loadFirebase();
  return a.au.signInWithEmailAndPassword(a.auth, email, pass);
};

export const signOutAdmin = async () => {
  const a = await loadFirebase();
  return a.au.signOut(a.auth);
};

export const saveDoc = async (col, id, data) => {
  const a = await loadFirebase();
  const clean = JSON.parse(JSON.stringify(data));
  clean.updatedAt = a.fs.serverTimestamp();
  if (id) {
    await a.fs.setDoc(a.fs.doc(a.db, col, id), clean, { merge: false });
    return id;
  }
  const ref = await a.fs.addDoc(a.fs.collection(a.db, col), clean);
  return ref.id;
};

export const removeDoc = async (col, id) => {
  const a = await loadFirebase();
  await a.fs.deleteDoc(a.fs.doc(a.db, col, id));
};

export const uploadImage = async (file, onProgress) => {
  const a = await loadFirebase();
  const safe = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
  const r = a.st.ref(a.storage, `uploads/${Date.now()}-${safe}`);
  const task = a.st.uploadBytesResumable(r, file, { contentType: file.type });
  await new Promise((res, rej) => {
    task.on('state_changed', (s) => onProgress && onProgress(s.bytesTransferred / s.totalBytes), rej, res);
  });
  return a.st.getDownloadURL(r);
};

export const sendMessage = async (data) => {
  const a = await loadFirebase();
  if (!a) throw new Error('offline');
  await a.fs.addDoc(a.fs.collection(a.db, 'messages'), { ...data, createdAt: a.fs.serverTimestamp() });
};
