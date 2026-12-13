const play = document.querySelector('#toggle');
const seek = document.querySelector('#seek');
const speed = document.querySelector('#speed');
const boat = document.querySelector('#boat');
const label = play.ariaLabel;
const start = 1800, end = 10200;
let time = 5400, running = false, previous, frame, rate = 1;

function paint() {
  boat.setAttribute('transform', 'translate(' + (66 + 668*time/12000) + ' ' + (345+2*Math.sin(time/460)) + ')');
  seek.value = time;
  const seconds = '0:' + String(Math.floor(time / 1000)).padStart(2,'0');
  document.querySelector('output').value = seconds;
  seek.setAttribute('aria-valuetext',seconds);
}
function tick(now) {
  time += Math.max(0, now - previous) * rate;
  previous = now;
  if (time >= end) time = start + (time-end) % (end-start);
  paint();
  frame = requestAnimationFrame(tick);
}
function pause() {
  cancelAnimationFrame(frame);
  running = false;
  play.ariaLabel = label;
  play.querySelector('path').setAttribute('d','M6 3L21 12L6 21Z');
}
play.onclick = () => {
  if (running) return pause();
  if (time < start || time >= end) time = start;
  running = true;
  play.ariaLabel = play.dataset.pause;
  play.querySelector('path').setAttribute('d','M5 4h5v16H5zM14 4h5v16h-5z');
  previous = performance.now();
  frame = requestAnimationFrame(tick);
};
seek.oninput = () => { pause(); time = Number(seek.value); paint(); };
speed.onclick = () => {
  rate = rate===1 ? 0.5 : rate===0.5 ? 2 : 1;
  speed.textContent = rate.toLocaleString(document.documentElement.lang)+'×';
};
document.addEventListener('visibilitychange', () => { if(document.hidden) pause(); });
document.querySelector('.controls').hidden=false;
paint();
