// Scripts do site Forró da Garoa (carregado no fim do index.html).
// Cada bloco é uma função; no fim do arquivo todas rodam isoladas:
// se uma falhar, as outras continuam funcionando.

// Surgir ao rolar: elementos com a classe "revelar" aparecem suavemente ao entrar na tela
function revelarAoRolar() {
  const obs = new IntersectionObserver(entradas => {
    entradas.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visivel'); obs.unobserve(e.target); } });
  }, { threshold: 0.15 });
  document.querySelectorAll('.revelar').forEach(el => obs.observe(el));
}

// Instrumentos: ao clicar, toca o som e a animação (triângulo, zabumba, sanfona)
function instrumentos() {
  const sons = {
    'instr-triangle': 'audio/triangulo.mp3',
    'instr-zabumba':  'audio/zabumba.mp3',
    'instr-sanfona':  'audio/sanfona.mp3'
  };
  document.querySelectorAll('.instrument').forEach(btn => {
    const chave = Object.keys(sons).find(c => btn.classList.contains(c));
    const som = chave ? new Audio(sons[chave]) : null;
    if (som) { som.preload = 'auto'; som.volume = 0.8; }
    btn.addEventListener('click', () => {
      if (som) { som.currentTime = 0; som.play().catch(() => {}); } // recomeça se clicar de novo
      btn.classList.remove('tocando');
      void btn.offsetWidth; // reinicia a animação se clicar de novo
      btn.classList.add('tocando');
    });
    btn.addEventListener('animationend', e => {
      if (e.target === btn.querySelector('svg') || e.target.classList.contains('tri-corpo')) btn.classList.remove('tocando');
    });
  });
}

// Botão "Copier": copia o e-mail e confirma
function botaoCopier() {
  document.querySelectorAll('.copier').forEach(bt => {
    bt.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(bt.dataset.copier); bt.textContent = 'Copié !'; }
      catch (e) { const r = document.createRange(); r.selectNodeContents(bt.previousElementSibling); const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r); bt.textContent = 'Sélectionné'; }
      setTimeout(() => { bt.textContent = 'Copier'; }, 2000);
    });
  });
}

// Vídeos dos músicos: computador = passar o mouse; celular = toca quando aparece na tela
function videosMusicos() {
  const midias = [...document.querySelectorAll('.midia')].filter(m => m.querySelector('video'));
  const tocar = m => { const v = m.querySelector('video'); v.play().then(() => m.classList.add('joue')).catch(() => {}); };
  const parar = m => { const v = m.querySelector('video'); m.classList.remove('joue'); v.pause(); };
  const temMouse = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const menosMovimento = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (temMouse) {
    midias.forEach(m => {
      m.addEventListener('mouseenter', () => tocar(m));
      m.addEventListener('mouseleave', () => { parar(m); m.querySelector('video').currentTime = 0; });
    });
  } else if (!menosMovimento) {
    const obs = new IntersectionObserver(entradas => {
      entradas.forEach(e => e.isIntersecting ? tocar(e.target) : parar(e.target));
    }, { threshold: 0.6 });
    midias.forEach(m => obs.observe(m));
  }
}

// Discos: ao clicar, abre o vídeo do YouTube numa janela por cima do site
function playerYoutube() {
  const dlg = document.querySelector('.player-video');
  const moldura = dlg.querySelector('.player-moldura');
  const fechar = () => { moldura.replaceChildren(); if (dlg.open) dlg.close(); };
  document.querySelectorAll('.disco[data-yt]').forEach(d => {
    d.addEventListener('click', () => {
      const f = document.createElement('iframe');
      f.src = `https://www.youtube-nocookie.com/embed/${d.dataset.yt}?autoplay=1&playsinline=1&rel=0`;
      f.title = d.querySelector('.disco-titre').textContent;
      f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      f.allowFullscreen = true;
      moldura.replaceChildren(f);
      dlg.showModal();
    });
  });
  dlg.querySelector('.fechar').addEventListener('click', fechar);
  dlg.addEventListener('click', e => { if (e.target === dlg) fechar(); }); // clique fora fecha
  dlg.addEventListener('close', () => moldura.replaceChildren());       // Esc também para o vídeo
}

[revelarAoRolar, instrumentos, botaoCopier, videosMusicos, playerYoutube].forEach(bloco => {
  try { bloco(); } catch (erro) { console.error(bloco.name, erro); }
});
