// Navegação da galeria de fotos: botões ‹ › e setas do teclado.
(() => {
  const gal = document.getElementById('gal');
  if (!gal) return;

  const step = (dir) => {
    const item = gal.querySelector('figure');
    if (!item) return;
    const gap = parseFloat(getComputedStyle(gal).columnGap) || 0;
    gal.scrollBy({ left: dir * (item.getBoundingClientRect().width + gap), behavior: 'smooth' });
  };

  document.getElementById('prev')?.addEventListener('click', () => step(-1));
  document.getElementById('next')?.addEventListener('click', () => step(1));

  gal.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
    if (e.key === 'ArrowLeft')  { e.preventDefault(); step(-1); }
  });
})();
