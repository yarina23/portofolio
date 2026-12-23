const $ = s => document.querySelector(s);
const fmt = s => isFinite(s) ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}` : '0:00';
const tracks = [...document.querySelectorAll('.track')];

tracks.forEach(track => {
  const audio = track.querySelector('audio');
  const btn = track.querySelector('.play');
  const bar = track.querySelector('progress, input');
  const time = track.querySelector('.time');
  const show = () => time.textContent = `${fmt(audio.currentTime)} / ${fmt(audio.duration)}`;

  const missing = () => time.textContent = 'Audio file not found in the audio folder';
  audio.querySelector('source:last-of-type').addEventListener('error', missing);
  btn.onclick = () => {
    if (!audio.paused) return audio.pause();
    if (audio.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) return missing();
    audio.play().catch(() => {});
  };
  audio.onplay = () => {
    tracks.forEach(t => { const a = t.querySelector('audio'); if (a !== audio) a.pause(); });
    track.classList.add('playing'); btn.textContent = '❚❚';
  };
  audio.onpause = () => { track.classList.remove('playing'); btn.textContent = '▶'; };
  audio.onloadedmetadata = show;
  audio.ontimeupdate = () => { bar.value = audio.currentTime / audio.duration * 100 || 0; show(); };
  if (bar.type === 'range') bar.oninput = () => { if (audio.duration) audio.currentTime = bar.value / 100 * audio.duration; };
  if (audio.readyState) show();
});

function flashReel() {
  const reel = $('#audio-reel');
  if (!reel) return;
  reel.classList.add('flash');
  setTimeout(() => reel.classList.remove('flash'), 1500);
}
document.querySelectorAll('a[href$="#audio-reel"]').forEach(a => a.addEventListener('click', flashReel));
if (location.hash === '#audio-reel') flashReel();

const listen = $('#listen');
if (listen) listen.onclick = () => {
  const reel = $('#audio-reel');
  reel.scrollIntoView(); reel.focus({ preventScroll: true }); flashReel();
  const music = $('.music audio');
  if (music.paused) $('.music .play').click();
};

