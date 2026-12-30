{
  const services = [
    ['Identidad de marca', 'Concepto, logo, paleta, tipografías y manual de marca, con las primeras aplicaciones.', 'Para marcas que arrancan o rebranding'],
    ['Redes sociales', 'Kit visual, posts, historias, reels con motion y plantillas editables.', 'Para que tu feed se reconozca de lejos'],
    ['Gráfica de packaging', 'Etiquetas, cajas y sistemas para variantes, con manual de uso y archivos para imprenta.', 'Gráfica sobre envases existentes'],
    ['Presentaciones', 'Pitch decks, propuestas comerciales y plantillas en Google Slides o PowerPoint.', 'Para vender, invertir o capacitar']
  ];
  const projects = [
    ['still', 'Still', 'Identidad de marca', '2026', 'img/still-ig02.jpg'],
    ['ctrl-recovery', 'CTRL Recovery', 'Packaging, editorial y redes', '2025', 'img/ctrl-cajas.jpg'],
    ['de-otro-tiempo', 'DeOtroTiempo', 'Diseño editorial', '2026', 'img/dot-portada.jpg'],
    ['alula', 'Alula', 'Identidad de marca', '2025', 'img/alula-tarjetas.jpg']
  ];
  const EMAIL = 'brunmalena@gmail.com';
  const pad = n => String(n).padStart(2, '0');

  const $ = id => document.getElementById(id);
  const svcEl = $('svc');
  if (svcEl) svcEl.innerHTML = services.map((s, i) =>
    `<li><a href="${document.body.dataset.page === 'index' ? 'servicios.html' : 'index.html#contacto'}" data-svc="${s[0]}"><span class="n">(${pad(i + 1)})</span><span class="t">${s[0]}</span><span class="d">${s[1]}<b>${s[2]}</b></span></a></li>`
  ).join('');

  // cover: an image path, or a colour until the project's photos arrive
  const cover = c => c.startsWith('#') ? `<i style="background:${c}"></i>` : `<img src="${c}" alt="" loading="lazy">`;
  const onProjects = !!document.querySelector('.views');
  const base = onProjects ? '#' : 'proyectos.html#';
  const idxEl = $('idx');
  if (idxEl) idxEl.innerHTML = projects.map((p, i) =>
    `<li><a href="${base}${p[0]}"><span class="cov" aria-hidden="true">${cover(p[4])}</span><span class="n">(${pad(i + 1)})</span><span class="t">${p[1]}</span><span class="k">${p[2]}</span><span class="y">${p[3]}</span><span class="th" aria-hidden="true">${cover(p[4])}</span></a></li>`
  ).join('');

  /* project bands: on hover the cursor becomes a round photo of the project */
  if (idxEl && matchMedia('(hover:hover) and (pointer:fine)').matches) {
    const peek = document.createElement('div');
    peek.className = 'peek';
    peek.setAttribute('aria-hidden', 'true');
    document.body.appendChild(peek);
    let x = 0, y = 0, raf = 0;
    const move = () => { raf = 0; peek.style.transform = `translate(${x}px,${y}px)`; };
    const links = [...idxEl.querySelectorAll('a')];
    let cur = null;
    const show = a => {
      if (a === cur) return;
      cur = a;
      if (!a) { peek.classList.remove('on'); return; }
      peek.innerHTML = cover(projects[links.indexOf(a)][4]).replace(' loading="lazy"', '');
      move();
      peek.classList.add('on');
    };
    const under = () => { const el = document.elementFromPoint(x, y); return el && el.closest('#idx a'); };
    links.forEach(a => {
      a.addEventListener('mouseenter', e => { x = e.clientX; y = e.clientY; show(a); });
      a.addEventListener('mouseleave', () => show(null));
    });
    addEventListener('mousemove', e => { x = e.clientX; y = e.clientY; if (!raf) raf = requestAnimationFrame(move); }, { passive: true });
    addEventListener('scroll', () => show(under()), { passive: true });
  }

  /* about page: hovering the description shows a round photo of Malena, like the project bands */
  const aboutText = document.querySelectorAll('.about .manifesto, .about .about-cols > p');
  if (aboutText.length && matchMedia('(hover:hover) and (pointer:fine)').matches) {
    const peek = document.createElement('div');
    peek.className = 'peek';
    peek.setAttribute('aria-hidden', 'true');
    peek.innerHTML = '<img src="img/malena.jpg" alt="">';
    document.body.appendChild(peek);
    let x = 0, y = 0, raf = 0;
    const move = () => { raf = 0; peek.style.transform = `translate(${x}px,${y}px)`; };
    aboutText.forEach(el => {
      el.addEventListener('mouseenter', e => { x = e.clientX; y = e.clientY; move(); peek.classList.add('on'); });
      el.addEventListener('mouseleave', () => peek.classList.remove('on'));
    });
    addEventListener('mousemove', e => { x = e.clientX; y = e.clientY; if (!raf) raf = requestAnimationFrame(move); }, { passive: true });
    addEventListener('scroll', () => { const el = document.elementFromPoint(x, y); if (!el || !el.closest('.about .manifesto, .about .about-cols > p')) peek.classList.remove('on'); }, { passive: true });
  }

  /* project views open over the page on their #id */
  const ids = projects.map(p => p[0]);
  let last = null;
  const route = () => {
    const id = location.hash.slice(1);
    const v = ids.includes(id) ? document.getElementById(id) : null;
    const moving = v && !matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.querySelectorAll('.proj.open').forEach(el => {
      el.classList.remove('open');
      /* the project you leave stays underneath while the next one slides over it */
      if (moving && el !== v) { el.classList.add('leaving'); setTimeout(() => el.classList.remove('leaving'), 900); }
    });
    document.documentElement.classList.toggle('viewing', !!v);
    if (v) {
      v.classList.add('open'); v.scrollTop = 0; last = id;
      /* the project page slides up into view, like the launch video */
      if (moving) {
        v.classList.remove('enter'); void v.offsetWidth; v.classList.add('enter');
        v.addEventListener('animationend', () => v.classList.remove('enter'), { once: true });
      }
    }
    else if (last) { const t = document.getElementById(id); if (t) t.scrollIntoView(); last = null; }
  };
  addEventListener('hashchange', route);
  addEventListener('keydown', e => { if (e.key === 'Escape' && document.documentElement.classList.contains('viewing')) location.hash = 'proyectos'; });

  /* gallery */
  const shots = [
    ['img/still-ig02.jpg', 'Placa de aluminio con el monograma de Still', 1080, 1350],
    ['img/still-grilla.jpg', 'Construcción del monograma y logotipo sobre grilla', 1080, 1350],
    ['img/still-etiqueta.jpg', 'Etiqueta con logotipo en relieve sobre tela gris', 1080, 1350],
    ['img/still-ig01.jpg', 'Lámpara de alabastro encendida con el logotipo de Still', 1080, 1350],
    ['img/still-18.jpg', 'Fichas de producto: Kern, Datum, Align y Threshold', 2400, 1350],
    ['img/still-ig04.jpg', 'Aplique de jade con aro dorado sobre pared bordó', 1080, 1350],
    ['img/still-ig06.jpg', 'Sello de lacre con el monograma de Still sobre papel', 1080, 1350]
  ];
  const ctrlShots = [
    ['img/ctrl-cajas.jpg', 'Cajas de envío de la Sauna Easy CTRL y la Pileta CTRL Pro', 2000, 1493],
    ['img/ctrl-manual-mano.jpg', 'Manual de uso de la Pileta CTRL Pro en la mano de una atleta', 896, 1195],
    ['img/ctrl-sleeve.jpg', 'CTRL Sleeve en la rodilla de un atleta, junto a su envase', 2000, 1493],
    ['img/ctrl-manual-sauna.jpg', 'Tapa del manual de uso de la Sauna Easy CTRL', 1080, 1530],
    ['img/ctrl-post-lentes.jpg', 'Posteo con el isotipo de CTRL sobre el rostro de un ciclista', 1080, 1350],
    ['img/ctrl-post-atletas.jpg', 'Posteo "Inspirado por atletas" con dos corredoras', 1080, 1350],
    ['img/ctrl-post-texto.jpg', 'Posteo tipográfico "Simple. Accesible. Inteligente."', 1080, 1350],
    ['img/ctrl-historia-pileta.jpg', 'Historia de producto de la Pileta Easy CTRL', 1080, 1920],
    ['img/ctrl-historia-bici.jpg', 'Historia con un ciclista en movimiento', 1080, 1920]
  ];
  const alulaShots = [
    ['img/alula-ventana.jpg', 'Logo de Alula en la vidriera del estudio', 1600, 1600],
    ['img/alula-papeleria.jpg', 'Papelería de Alula: hoja, tarjeta y sobre', 1600, 1040],
    ['img/alula-web.jpg', 'Portada del sitio web de Alula', 1600, 1040],
    ['img/alula-remera.jpg', 'Remera verde con el logo de Alula', 1600, 1040],
    ['img/alula-mat.jpg', 'Mat de yoga con el patrón del sol de Alula', 1600, 1040],
    ['img/alula-historias.jpg', 'Historias de Instagram de Alula en tres celulares', 1600, 1040],
    ['img/alula-tarjetas.jpg', 'Tarjetas personales de Alula con el logo en relieve', 1600, 1040],
    ['img/alula-indumentaria.jpg', 'Medias y ropa de yoga con la marca Alula', 1600, 1040],
    ['img/alula-tote.jpg', 'Tote bag y pesas con el logo de Alula', 1600, 1040]
  ];
  const dotShots = [
    ['img/dot-portada.jpg', 'La revista apoyada sobre un sillón de terciopelo', 1080, 1350],
    ['img/dot-tapa.jpg', 'Tapa de la revista El arte de habitar, de DeOtroTiempo', 1080, 1350],
    ['img/dot-revista.jpg', 'Dobles páginas de la revista, capítulo Materia y forma', 1080, 1350],
    ['img/dot-ojeada-1.jpg', 'La revista hojeada sobre una mesa de madera', 1920, 1080, 'img/dot-ojeada-1.mp4'],
    ['img/dot-indice.jpg', 'Índice y prólogo de la revista, El arte de habitar', 2400, 1350],
    ['img/dot-cita.jpg', 'Doble página con una cita, sobre una cocina blanca', 1080, 1350],
    ['img/dot-ojeada-2.jpg', 'Todas las dobles páginas de la revista en secuencia', 1920, 1080, 'img/dot-ojeada-2.mp4']
  ];
  const galleries = { gal: shots, 'gal-ctrl': ctrlShots, 'gal-alula': alulaShots, 'gal-dot': dotShots };
  const galleryRows = {
    gal: [['1/13', 2], ['1/9', 2], ['5/13', 1], ['5/13', 2]],
    'gal-ctrl': [['1/13', 2], ['5/13', 1], ['1/13', 3], ['1/9', 3]],
    'gal-alula': [['1/13', 2], ['5/13', 1], ['1/13', 2], ['1/9', 1], ['1/13', 3]],
    'gal-dot': [['1/9', 2], ['9/13', 1], ['1/13', 1], ['1/13', 2], ['3/13', 1]]
  };
  let set = shots;
  const galEls = Object.keys(galleries).map(id => $(id)).filter(Boolean);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  galEls.forEach(gal => {
    const list = galleries[gal.id];
    gal.innerHTML = list.map((s, i) =>
      `<figure${gal.id === 'gal' && s[2] > s[3] ? ' class="wide"' : ''}><button type="button" class="gal-open" data-i="${i}" aria-label="${s[1]}">${s[4]
        ? `<video src="${s[4]}" poster="${s[0]}" width="${s[2]}" height="${s[3]}" muted loop playsinline ${reduce ? '' : 'autoplay'} preload="metadata" aria-label="${s[1]}"></video>`
        : `<img src="${s[0]}" width="${s[2]}" height="${s[3]}" alt="${s[1]}" ${i > 1 ? 'loading="lazy"' : ''}>`}</button></figure>`
    ).join('');
    /* rows: photos side by side share one height; each row starts and ends on a column line */
    const rows = galleryRows[gal.id];
    if (rows) {
      const figs = [...gal.children];
      let k = 0;
      rows.forEach(([cols, n], r) => {
        const row = document.createElement('div');
        row.className = 'gal-row';
        row.style.gridColumn = cols;
        row.style.gridRow = r + 1;
        figs.slice(k, k + n).forEach(f => {
          const im = f.querySelector('img, video');
          f.style.flex = `${100 * im.getAttribute('width') / im.getAttribute('height')} 1 0`;
          row.appendChild(f);
        });
        k += n;
        gal.appendChild(row);
      });
    }
    /* photos rise into place, one after another, as you scroll down */
    if ('IntersectionObserver' in window && !reduce) {
      gal.classList.add('reveal');
      const io = new IntersectionObserver(es => es.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      }), { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });
      gal.querySelectorAll('figure').forEach(f => io.observe(f));
    }
  });
  if (galEls.length) {
    /* lightbox: one photo at a time */
    const lb = $('lb'), img = $('lb-img'), vid = $('lb-vid'), count = $('lb-count');
    let cur = 0, opener = null;
    const show = i => {
      cur = (i + set.length) % set.length;
      const v = set[cur][4];
      img.hidden = !!v; vid.hidden = !v;
      if (v) { vid.src = v; vid.poster = set[cur][0]; vid.setAttribute('aria-label', set[cur][1]); if (!reduce) vid.play().catch(() => {}); }
      else { vid.pause(); vid.removeAttribute('src'); img.src = set[cur][0]; img.alt = set[cur][1]; }
      count.textContent = `${pad(cur + 1)} / ${pad(set.length)}`;
    };
    const open = (i, btn) => { opener = btn; show(i); lb.hidden = false; document.documentElement.classList.add('lb-on'); $('lb-close').focus(); };
    const close = () => { vid.pause(); lb.hidden = true; document.documentElement.classList.remove('lb-on'); if (opener) opener.focus(); };
    galEls.forEach(gal => gal.addEventListener('click', e => {
      const b = e.target.closest('.gal-open');
      if (!b) return;
      set = galleries[gal.id];
      lb.setAttribute('aria-label', gal.getAttribute('aria-label'));
      open(+b.dataset.i, b);
    }));
    $('lb-close').addEventListener('click', close);
    $('lb-prev').addEventListener('click', () => show(cur - 1));
    $('lb-next').addEventListener('click', () => show(cur + 1));
    lb.addEventListener('click', e => { if (e.target === lb || e.target.classList.contains('lb-fig')) close(); });
    document.addEventListener('keydown', e => {
      if (lb.hidden) return;
      if (e.key === 'Escape') { e.stopPropagation(); close(); }
      else if (e.key === 'ArrowRight') show(cur + 1);
      else if (e.key === 'ArrowLeft') show(cur - 1);
      else if (e.key === 'Tab') { // keep focus inside
        const f = [...lb.querySelectorAll('button')], first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    }, true);
    let tx = null;
    lb.addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', e => { if (tx === null) return; const dx = e.changedTouches[0].clientX - tx; if (Math.abs(dx) > 40) show(cur + (dx < 0 ? 1 : -1)); tx = null; });
    addEventListener('hashchange', () => { if (!lb.hidden) close(); });
  }

  /* orb follows pointer a little */
  const orb = $('orb');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (orb && !still && matchMedia('(pointer: fine)').matches) {
    addEventListener('pointermove', e => {
      const dx = (e.clientX / innerWidth - .5) * 40;
      const dy = (e.clientY / innerHeight - .5) * 30;
      orb.style.transform = `translate(${dx}px, ${dy}px)`;
    }, { passive: true });
  }

  /* contact (home page only) */
  if ($('brief')) {

  const chips = document.getElementById('chips');
  chips.innerHTML = services.map(s => `<button type="button" aria-pressed="false">${s[0]}</button>`).join('') +
    '<button type="button" aria-pressed="false">Todavía no sé</button>';
  const toggle = (b, on) => b.setAttribute('aria-pressed', on ?? b.getAttribute('aria-pressed') !== 'true');
  chips.addEventListener('click', e => { const b = e.target.closest('button'); if (b) toggle(b); });

  const msg = document.getElementById('msg');
  const mail = document.getElementById('mail');
  const build = () => {
    const sel = [...chips.children].filter(b => b.getAttribute('aria-pressed') === 'true').map(b => b.textContent);
    const en = document.documentElement.lang === 'en';
    const subject = (en ? 'Project enquiry' : 'Consulta de proyecto') + (sel.length ? ': ' + sel.join(', ') : '');
    const body = en
      ? `Hi Malena,\n\n${msg.value.trim() || 'I am writing about a project for my brand.'}\n\nI am interested in: ${sel.join(', ') || 'to be defined'}\n`
      : `Hola Malena,\n\n${msg.value.trim() || 'Te escribo por un proyecto para mi marca.'}\n\nMe interesa: ${sel.join(', ') || 'a definir'}\n`;
    return `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };
  document.getElementById('brief').addEventListener('submit', e => {
    e.preventDefault();
    mail.href = build();
    location.href = mail.href;
  });

  }

  /* keep project views just under the sticky header */
  const top = document.querySelector('.top');
  const setH = () => document.documentElement.style.setProperty('--hh', top.offsetHeight + 'px');
  const hro = new ResizeObserver(setH); hro.observe(top); setH();
  route();
  const copied = $('copied');
  if ($('copy')) $('copy').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(EMAIL); copied.textContent = document.documentElement.lang === 'en' ? 'Email copied' : 'Email copiado'; }
    catch { copied.textContent = EMAIL; }
    setTimeout(() => { copied.textContent = ''; }, 2500);
  });

  /* tag lists: never leave one tag alone on the last row */
  const balanceTags = () => {
    document.querySelectorAll('.traits,.tools,.chips').forEach(list => {
      list.querySelectorAll('.brk').forEach(b => b.remove());
      const items = [...list.children];
      if (items.length < 3) return;
      const last = items[items.length - 1], prev = items[items.length - 2];
      if (last.offsetTop > prev.offsetTop) {
        const b = document.createElement(list.tagName === 'UL' ? 'li' : 'span');
        b.className = 'brk';
        b.setAttribute('aria-hidden', 'true');
        list.insertBefore(b, prev);
      }
    });
  };
  addEventListener('resize', balanceTags);
  if (document.fonts) document.fonts.ready.then(balanceTags);

  /* language: Spanish is written in the HTML, English comes from i18n.js */
  const EN = window.I18N_EN || {};
  const norm = t => t.replace(/\s+/g, ' ').trim();
  const orig = new WeakMap();
  const ATTRS = ['placeholder', 'aria-label', 'alt', 'content'];
  let lang = 'es';
  try { lang = localStorage.getItem('mb-lang') === 'en' ? 'en' : 'es'; } catch {}
  const tr = t => (lang === 'en' && EN[norm(t)]) || t;
  const apply = () => {
    document.documentElement.lang = lang;
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let n;
    while ((n = w.nextNode())) {
      if (n.parentElement.closest('script,.lang')) continue;
      if (!orig.has(n)) orig.set(n, n.nodeValue);
      const o = orig.get(n), k = norm(o);
      if (!k) continue;
      const en = lang === 'en' && EN[k];
      n.nodeValue = en ? o.match(/^\s*/)[0] + en + o.match(/\s*$/)[0] : o;
    }
    document.querySelectorAll('[placeholder],[aria-label],[alt],meta[name=description],meta[property^="og:"]').forEach(el => {
      ATTRS.forEach(a => {
        if (!el.hasAttribute(a) || el.closest('.lang')) return;
        const key = 'es' + a.replace(/-./g, m => m[1].toUpperCase());
        if (!(key in el.dataset)) el.dataset[key] = el.getAttribute(a);
        el.setAttribute(a, tr(el.dataset[key]));
      });
    });
    // keep the last two words of every paragraph together, so no line ends with one word alone
    document.querySelectorAll('p,li,summary,dd,.svc .d,.steps p').forEach(el => {
      if (el.closest('.ticker,nav,.chips,.track')) return;
      const tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      let last = null, t;
      while ((t = tw.nextNode())) if (t.nodeValue.trim()) last = t;
      if (!last) return;
      const v = last.nodeValue, end = v.trimEnd().length, i = v.lastIndexOf(' ', end - 1);
      if (i > 0 && v.slice(0, i).trim()) last.nodeValue = v.slice(0, i) + '\u00A0' + v.slice(i + 1);
    });
    if (typeof balanceTags === 'function') requestAnimationFrame(balanceTags);
    if (!document.documentElement.dataset.esTitle) document.documentElement.dataset.esTitle = document.title;
    document.title = tr(document.documentElement.dataset.esTitle);
    const b = $('lang');
    if (b) {
      const on = lang === 'en';
      b.textContent = on ? 'ES' : 'EN';
      b.setAttribute('aria-pressed', on);
      b.setAttribute('aria-label', on ? 'Cambiar a español' : 'Switch to English');
    }
  };
  if ($('lang')) $('lang').addEventListener('click', () => {
    lang = lang === 'en' ? 'es' : 'en';
    try { localStorage.setItem('mb-lang', lang); } catch {}
    apply();
  });
  apply();
}


/* ── Scroll motion: big type rises into place, lines draw left to right ── */
(() => {
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const root = document.documentElement;
  root.classList.add('mo');

  // 1. big type: rises from below and fades in
  const big = document.querySelectorAll('h1, h2, .p-text.big, #idx .t, #svc .t');
  big.forEach(el => el.classList.add('rise'));

  // 2. horizontal rules: any element with a top/bottom line (and no side lines) gets a drawn line
  const skip = el => el.closest('.top, .lb, .peek, form, button, input, textarea, select');
  const lined = [];
  document.querySelectorAll('main *, footer, footer *, hr').forEach(el => {
    if (skip(el)) return;
    const cs = getComputedStyle(el);
    if (parseFloat(cs.borderLeftWidth) || parseFloat(cs.borderRightWidth)) return;
    ['Top', 'Bottom'].forEach(side => {
      const w = parseFloat(cs[`border${side}Width`]);
      if (!w || cs[`border${side}Style`] === 'none') return;
      const ln = document.createElement('span');
      ln.className = 'ln';
      ln.setAttribute('aria-hidden', 'true');
      ln.style.cssText = `${side.toLowerCase()}:${-w}px;height:${w}px;background:${cs[`border${side}Color`]}`;
      el.style[`border${side}Color`] = 'transparent';
      if (cs.position === 'static') el.style.position = 'relative';
      el.appendChild(ln);
      lined.push(el);
    });
  });

  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('seen');
    io.unobserve(e.target);
  }), { threshold: 0, rootMargin: '0px 0px -10% 0px' });
  [...big, ...new Set(lined)].forEach(el => io.observe(el));
})();
