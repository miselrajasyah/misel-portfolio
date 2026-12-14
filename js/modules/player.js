import { h } from './util.js';
import { createProfileMotion } from './motion.js';

/*
  Profile video player. Order of preference:
  1. local file (assets/video/misel-profile.mp4) when it exists and can be decoded;
  2. otherwise the interactive Canvas motion graphic, so the player is never a black screen.
  The motion graphic is shown immediately and swapped for the real video only when the file proves playable.
*/
export const mountProfilePlayer = ({ local, title = '', autoplay = true }) => {
  const box = h('div', { class: 'vid-player' });
  const motion = createProfileMotion({ autoplay, title });
  box.append(motion);
  if (!local) return box;
  const v = document.createElement('video');
  v.controls = true;
  v.playsInline = true;
  v.preload = 'metadata';
  v.setAttribute('aria-label', title);
  let settled = false;
  const fail = () => { if (settled) return; settled = true; v.removeAttribute('src'); v.load(); };
  const ok = () => {
    if (settled || !box.isConnected) return;
    settled = true;
    if (motion.stop) motion.stop();
    box.replaceChildren(v);
    v.style.cssText = 'width:100%;height:100%;display:block;background:#000;object-fit:contain';
    if (autoplay) v.play().catch(() => {});
  };
  v.addEventListener('loadeddata', ok, { once: true });
  v.addEventListener('error', fail, { once: true });
  setTimeout(() => { if (!settled && v.readyState < 2) fail(); }, 6000);
  v.src = local;
  return box;
};
