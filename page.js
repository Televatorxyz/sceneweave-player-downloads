const dialogs = document.querySelectorAll('dialog');
for (const link of document.querySelectorAll('.help, [data-dialog]')) {
  const panel = document.getElementById(link.dataset.dialog || link.hash.slice(1));
  link.setAttribute('aria-haspopup', 'dialog');
  link.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    panel.showModal();
  });
}

for (const panel of dialogs) {
  panel.addEventListener('close', () => {
    if (location.hash === '#' + panel.id) history.replaceState(null, '', location.pathname + location.search);
  });
  panel.addEventListener('click', event => {
    if (event.target !== panel) return;
    const rect = panel.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) panel.close();
  });
}

function openLinkedPanel() {
  const target = document.getElementById(location.hash.slice(1));
  if (target instanceof HTMLDialogElement && !target.open) target.showModal();
}
window.addEventListener('hashchange', openLinkedPanel);
openLinkedPanel();

const preview = document.querySelector('#preview');
const detail = preview.querySelector('.detail');
detail.addEventListener('click', event => {
  const box = detail.getBoundingClientRect();
  const x = event.detail ? (event.clientX - box.left) / box.width : 0.5;
  const y = event.detail ? (event.clientY - box.top) / box.height : 0.5;
  const enlarge = detail.getAttribute('aria-pressed') !== 'true';
  detail.setAttribute('aria-pressed', String(enlarge));
  preview.scrollLeft = enlarge ? x * detail.offsetWidth - preview.clientWidth / 2 : 0;
  preview.scrollTop = enlarge ? y * detail.offsetHeight - preview.clientHeight / 2 : 0;
});
preview.addEventListener('close', () => detail.setAttribute('aria-pressed','false'));
