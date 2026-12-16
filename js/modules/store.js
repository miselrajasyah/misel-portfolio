import { missions as m0 } from '../data/missions.js';
import { awards as a0, copyrights as c0, publications as p0 } from '../data/archive.js';
import { gallery as g0, videos as v0 } from '../data/media.js';

const remote = { missions: [], awards: [], copyrights: [], photos: [], videos: [], publications: [] };

const lo = (v) => (v && typeof v === 'object' ? v : { id: v || '', en: v || '', ja: v || '' });
const lines = (v) => (Array.isArray(v) ? v : String(v || '').split(/\n|,/).map((s) => s.trim()).filter(Boolean));

const normMission = (d) => ({
  id: d.docId || d.id,
  remote: true,
  num: Number(d.num) || 99,
  cats: lines(d.cats).length ? lines(d.cats) : ['ped'],
  title: lo(d.title),
  tag: lo(d.tag),
  period: lo(d.period),
  k: lo(d.k), r: lo(d.r), p: lo(d.p), h: lo(d.h),
  numbers: (d.numbers || []).map((n) => ({ v: n.v, l: lo(n.l) })),
  tech: lines(d.tech),
  note: lo(d.note),
  images: lines(d.images),
  videoUrl: d.videoUrl || '',
  bonus: Boolean(d.bonus)
});

const normAward = (d) => ({
  id: d.docId || d.id,
  remote: true,
  level: d.level === 'school' ? 'school' : 'univ',
  year: Number(d.year) || new Date().getFullYear(),
  name: lo(d.name), org: d.org || '', date: lo(d.date), result: lo(d.result),
  certs: lines(d.certs)
});

const normCopyright = (d) => ({
  id: d.docId || d.id,
  remote: true,
  title: lo(d.title), sub: lo(d.sub), reg: d.reg || '', app: d.app || '',
  date: lo(d.date), type: lo(d.type), role: lo(d.role), img: d.img || ''
});

const normPub = (d) => ({ id: d.docId || d.id, remote: true, year: Number(d.year) || 0, date: lo(d.date), title: typeof d.title === 'object' ? (d.title.en || d.title.id || '') : (d.title || ''), venue: d.venue || '', authors: d.authors || '', url: d.url || '' });
const normPhoto = (d) => ({ id: d.docId || d.id, remote: true, img: d.img, g: d.g || 'class', cap: lo(d.cap) });
const normVideo = (d) => ({ id: d.docId || d.id, remote: true, url: d.url, title: lo(d.title), poster: d.poster || 'photo-portrait', film: false });

const merge = (local, rem, norm, sorter) => {
  const hidden = new Set(rem.filter((d) => d.hidden).map((d) => d.docId || d.id));
  const over = new Map(rem.filter((d) => !d.hidden).map((d) => [d.docId || d.id, norm(d)]));
  const base = local.filter((x) => !hidden.has(x.id)).map((x) => over.get(x.id) || x);
  const extra = [...over.values()].filter((x) => !local.some((l) => l.id === x.id));
  const all = [...base, ...extra];
  return sorter ? all.sort(sorter) : all;
};

export const store = {
  get missions() { return merge(m0, remote.missions, normMission, (a, b) => a.num - b.num); },
  get awards() { return merge(a0, remote.awards, normAward, (a, b) => b.year - a.year); },
  get copyrights() { return merge(c0, remote.copyrights, normCopyright); },
  get publications() { return merge(p0, remote.publications, normPub, (a, b) => (b.year || 0) - (a.year || 0)); },
  get gallery() { return [...g0, ...remote.photos.filter((d) => !d.hidden).map(normPhoto)]; },
  get videos() { return [...v0, ...remote.videos.filter((d) => !d.hidden).map(normVideo)]; },
  remote
};

export const setRemote = (name, docs) => {
  remote[name] = docs;
  document.dispatchEvent(new CustomEvent('datachange', { detail: { name } }));
};
