/* Ofertas dentro del aula (hecho por Claude, 04/12/2026, pedido de Fran; idea tomada de cómo lo hace Hotmart).
   1) «Tu próximo aprendizaje está acá»: una tarjeta que aparece deslizándose con un extra que el alumno todavía no tiene
      (los upsell/downsell del curso). Sale al entrar al curso, al empezar cada módulo y cada tanto entre clases.
      En la compu va arriba de la lista de clases; en el celular, debajo del video.
   2) «¿Y si seguimos aprendiendo?»: una ventana con los otros cursos de Universo Musical que no compró, pasando solos.
      Sale de vez en cuando al cambiar de clase (nunca en las primeras, como mucho una vez por día). Lleva a la página de venta.
   Cada aula lo arranca con Vender.iniciar({...}) y avisa cada clase con Vender.alAbrirClase({...}). */
(() => {
  'use strict';
  const LANDING = {
    megapack: 'https://tienda.escueladebombo.online',
    agustina: 'https://violindesdecero.universomusical.online',
    'violin-folclorico': 'https://violin-folclorico.impultienda.ar',
    canto: 'https://tecnica-vocal-folclorica.impultienda.ar',
    charango: 'https://charango-folclorico.impultienda.ar',
    'guitarra-electrica': 'https://guitarrafolc.universomusical.online',
    'guitarra-folclorica': 'https://guitarra-folclorica-desde-cero.impultienda.ar'
  };
  const NO_OFRECER = ['ritmos'];
  const CADA = 4;            // la tarjeta vuelve cada 4 clases
  const PROB_VENTANA = 0.3;  // chance de la ventana de cursos al cambiar de clase (ya pasadas 3 clases)
  let cfg = null, vistas = 0, rotar = 0, cerradas = 0, timer = null;

  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'})[c]);
  const leer = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const guardar = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
  const hoy = () => new Date().toISOString().slice(0, 10);
  const conUtm = (url, medio) => url + (url.indexOf('?') < 0 ? '?' : '&') + 'utm_source=aula&utm_medium=' + medio + '&utm_campaign=' + encodeURIComponent(cfg.app);

  const css = `
.vx-card{border:1px solid var(--line);background:var(--surface);border-radius:16px;margin:12px;padding:12px 14px;box-shadow:var(--shadow);animation:vxSube .45s cubic-bezier(.2,.8,.2,1)}
.stage-in > .vx-card{margin:14px 16px 0}
@keyframes vxSube{from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:none}}
.vx-head{display:flex;align-items:center;gap:8px}
.vx-head b{font-size:15px}
.vx-head small{display:block;color:var(--muted);font-size:12.5px}
.vx-head .vx-sp{flex:1}
.vx-ib{width:34px;height:34px;border-radius:10px;display:grid;place-items:center;border:0;background:none;color:var(--muted);cursor:pointer}
.vx-ib:hover{background:var(--surface2);color:var(--ink)}
.vx-ib svg{width:18px;height:18px}
.vx-card.cerrada .vx-body{display:none}
.vx-card.cerrada .vx-chev{transform:rotate(180deg)}
.vx-body{border-top:1px solid var(--line);margin-top:10px;padding-top:10px}
.vx-prod{display:flex;gap:10px;align-items:center}
.vx-ic{width:44px;height:44px;border-radius:12px;display:grid;place-items:center;background:var(--accent-soft);color:var(--accent-text);flex:none}
.vx-ic svg{width:24px;height:24px}
.vx-prod b{display:block;font-size:15px;line-height:1.25}
.vx-prod small{color:var(--muted);font-size:12.5px}
.vx-txt{color:var(--muted);font-size:13.5px;margin:8px 0 0;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.vx-txt.todo{display:block}
.vx-mas{border:0;background:none;color:var(--accent-text);font:inherit;font-size:13px;text-decoration:underline;cursor:pointer;padding:0}
.vx-precio{margin:8px 0;font-size:15px}
.vx-precio b{font-size:19px}
.vx-card .btn{width:100%;min-height:46px;font-size:15px}
.vx-fondo{position:fixed;inset:0;z-index:300;background:rgba(3,14,13,.62);display:flex;align-items:center;justify-content:center;padding:16px;animation:vxAparece .25s ease}
@keyframes vxAparece{from{opacity:0}to{opacity:1}}
.vx-modal{width:min(560px,100%);min-width:0;max-width:100%;overflow:hidden;background:var(--surface);color:var(--ink);border-radius:22px;box-shadow:0 24px 60px rgba(0,0,0,.35);padding:20px 0 16px;animation:vxSube .4s cubic-bezier(.2,.8,.2,1);position:relative}
.vx-modal h2{margin:0 20px;font-size:21px;padding-right:40px}
.vx-modal p.vx-sub{margin:4px 20px 14px;color:var(--muted);font-size:14.5px}
.vx-modal .vx-x{position:absolute;top:12px;right:12px}
.vx-pista{display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;padding:4px 20px 8px;scrollbar-width:none;scroll-behavior:smooth}
.vx-pista::-webkit-scrollbar{display:none}
.vx-curso{flex:0 0 78%;scroll-snap-align:center;border:1px solid var(--line);border-radius:18px;overflow:hidden;background:var(--surface2);text-decoration:none;color:inherit;display:flex;flex-direction:column}
@media (min-width:560px){.vx-curso{flex-basis:62%}}
.vx-cover{position:relative;height:120px;background:radial-gradient(circle at 85% 10%,#1d5a50,#092321 70%);color:#E5BE60;padding:14px 16px;display:flex;flex-direction:column;justify-content:flex-end;overflow:hidden}
.vx-cover::before,.vx-cover::after{content:"";position:absolute;border:1px solid rgba(229,190,96,.22);border-radius:50%;right:-50px;top:-60px;width:180px;height:180px}
.vx-cover::after{width:120px;height:120px;right:-20px;top:-30px}
.vx-cover .vx-ci{position:absolute;right:16px;top:14px;width:40px;height:40px}
.vx-cover .vx-ci svg{width:40px;height:40px}
.vx-cover small{font-size:11px;letter-spacing:.14em;text-transform:uppercase;font-weight:700}
.vx-cover b{color:#F3EEE2;font-size:20px;line-height:1.15}
.vx-cb{padding:12px 16px 14px;display:flex;flex-direction:column;gap:10px;flex:1}
.vx-cb p{margin:0;color:var(--muted);font-size:14px}
.vx-cb span{margin-top:auto;font-weight:700;color:var(--accent-text)}
.vx-puntos{display:flex;justify-content:center;gap:6px;margin-top:6px}
.vx-puntos i{width:7px;height:7px;border-radius:50%;background:var(--line)}
.vx-puntos i.on{background:var(--accent)}
.vx-luego{display:block;margin:10px auto 0;border:0;background:none;color:var(--muted);font:inherit;font-size:14px;text-decoration:underline;cursor:pointer;min-height:40px}
@media (prefers-reduced-motion:reduce){.vx-card,.vx-modal,.vx-fondo{animation:none}.vx-pista{scroll-behavior:auto}}`;

  function ponerCss() {
    if (document.getElementById('vx-css')) return;
    const s = document.createElement('style'); s.id = 'vx-css'; s.textContent = css; document.head.append(s);
  }

  const ICO = {
    chev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 15l6-6 6 6"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    regalo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="8" width="18" height="13" rx="2"/><path d="M12 8v13M3 12h18M12 8c-2-4-6-4-6-1.5S10 8 12 8zm0 0c2-4 6-4 6-1.5S14 8 12 8z"/></svg>'
  };

  /* ---------- 1) Tarjeta «Tu próximo aprendizaje está acá» ---------- */
  function sacarTarjeta() { document.querySelectorAll('.vx-card').forEach(n => n.remove()); }

  function mostrarTarjeta() {
    const ofertas = cfg.ofertas() || [];
    sacarTarjeta();
    if (!ofertas.length || cerradas >= 3) return;
    const o = ofertas[rotar++ % ofertas.length];
    const enCompu = matchMedia('(min-width:1024px)').matches;
    const donde = enCompu ? document.querySelector('#side .side-h') : document.querySelector('.stage-in .under');
    if (!donde) return;
    const el = document.createElement('section');
    el.className = 'vx-card';
    el.setAttribute('aria-label', 'Tu próximo aprendizaje');
    el.innerHTML = `<div class="vx-head"><span><b>Tu próximo aprendizaje está acá</b><small>Para sumar a lo que ya estás aprendiendo</small></span><span class="vx-sp"></span>
        <button class="vx-ib vx-chev-b" type="button" aria-expanded="true" aria-label="Achicar"><span class="vx-chev">${ICO.chev}</span></button>
        <button class="vx-ib vx-cerrar" type="button" aria-label="Cerrar">${ICO.x}</button></div>
      <div class="vx-body"><div class="vx-prod"><span class="vx-ic">${ICO.regalo}</span><span><b>${esc(o.titulo)}</b><small>${esc(o.incluye || 'Material extra')}</small></span></div>
        ${o.bajada ? `<p class="vx-txt">${esc(o.bajada)}</p><button class="vx-mas" type="button">Mostrar más</button>` : ''}
        <p class="vx-precio">Por <b>${esc(cfg.precio(o))}</b></p>
        <a class="btn primary" href="${esc(cfg.comprar(o))}" target="_blank" rel="noopener">Sumarlo a mi aprendizaje</a></div>`;
    donde.after(el);
    el.querySelector('.vx-chev-b').onclick = e => { const c = el.classList.toggle('cerrada'); e.currentTarget.setAttribute('aria-expanded', String(!c)); e.currentTarget.setAttribute('aria-label', c ? 'Ver' : 'Achicar'); };
    el.querySelector('.vx-cerrar').onclick = () => { cerradas++; el.remove(); };
    const mas = el.querySelector('.vx-mas');
    if (mas) mas.onclick = () => { el.querySelector('.vx-txt').classList.add('todo'); mas.remove(); };
    el.querySelector('a.btn').addEventListener('click', () => { if (cfg.alComprar) cfg.alComprar(o); });
  }

  /* ---------- 2) Ventana «¿Y si seguimos aprendiendo?» ---------- */
  function otrosCursos() {
    const propias = new Set(cfg.propias ? cfg.propias() : [cfg.app]);
    return (cfg.catalogo || []).filter(a => !propias.has(a.app) && NO_OFRECER.indexOf(a.app) < 0 && LANDING[a.app]);
  }

  function cerrarVentana() {
    clearInterval(timer); timer = null;
    const f = document.querySelector('.vx-fondo'); if (f) f.remove();
    document.removeEventListener('keydown', teclaVentana);
  }
  function teclaVentana(e) { if (e.key === 'Escape') cerrarVentana(); }

  function mostrarVentana(lista) {
    if (document.querySelector('.vx-fondo')) return;
    guardar('vx_ventana_' + cfg.app, hoy());
    try { if (window.Videoteca && Videoteca.pausarTodo) Videoteca.pausarTodo(); } catch (e) {}
    const fondo = document.createElement('div');
    fondo.className = 'vx-fondo';
    fondo.innerHTML = `<div class="vx-modal" role="dialog" aria-modal="true" aria-labelledby="vxT">
        <button class="vx-ib vx-x" type="button" aria-label="Cerrar">${ICO.x}</button>
        <h2 id="vxT">¿Y si seguimos aprendiendo?</h2>
        <p class="vx-sub">Otros cursos de Universo Musical, con la misma forma de enseñar.</p>
        <div class="vx-pista">${lista.map(a => `<a class="vx-curso" href="${esc(conUtm(LANDING[a.app], 'popup'))}" target="_blank" rel="noopener">
            <span class="vx-cover"><span class="vx-ci">${cfg.icono ? cfg.icono(a.ico) || '' : ''}</span><small>${esc(a.tipo || 'Curso')}</small><b>${esc(a.nombre)}</b></span>
            <span class="vx-cb"><p>${esc(a.bajada || '')}</p><span>Conocer el curso ›</span></span></a>`).join('')}</div>
        <div class="vx-puntos">${lista.map((a, i) => `<i class="${i ? '' : 'on'}"></i>`).join('')}</div>
        <button class="vx-luego" type="button">Ahora no, sigo con mi clase</button></div>`;
    document.body.append(fondo);
    fondo.addEventListener('click', e => { if (e.target === fondo) cerrarVentana(); });
    fondo.querySelector('.vx-x').onclick = cerrarVentana;
    fondo.querySelector('.vx-luego').onclick = cerrarVentana;
    document.addEventListener('keydown', teclaVentana);
    fondo.querySelector('.vx-x').focus();
    const pista = fondo.querySelector('.vx-pista'), puntos = fondo.querySelectorAll('.vx-puntos i');
    const actual = () => { const w = pista.firstElementChild ? pista.firstElementChild.getBoundingClientRect().width + 12 : 1; return Math.round(pista.scrollLeft / w); };
    pista.addEventListener('scroll', () => { const k = actual(); puntos.forEach((p, i) => p.classList.toggle('on', i === k)); }, {passive: true});
    let quieto = false;
    pista.addEventListener('pointerdown', () => { quieto = true; });
    pista.addEventListener('mouseenter', () => { quieto = true; });
    pista.addEventListener('mouseleave', () => { quieto = false; });
    if (lista.length > 1 && !matchMedia('(prefers-reduced-motion:reduce)').matches) {
      timer = setInterval(() => {
        if (quieto) return;
        const k = (actual() + 1) % lista.length;
        const hijo = pista.children[k];
        pista.scrollTo({left: hijo.offsetLeft - pista.offsetLeft - (pista.clientWidth - hijo.clientWidth) / 2});
      }, 2600);
    }
  }

  /* ---------- API ---------- */
  function iniciar(c) { cfg = c; ponerCss(); }

  function alAbrirClase(info) {
    if (!cfg) return;
    info = info || {};
    vistas++;
    if (vistas === 1 || info.primeraDelModulo || vistas % CADA === 0) setTimeout(mostrarTarjeta, vistas === 1 ? 1200 : 500);
    else sacarTarjeta();
    if (vistas >= 4 && leer('vx_ventana_' + cfg.app) !== hoy() && Math.random() < PROB_VENTANA) {
      const lista = otrosCursos();
      if (lista.length) setTimeout(() => mostrarVentana(lista), 900);
    }
  }

  window.Vender = {iniciar, alAbrirClase, mostrarTarjeta, mostrarVentana: () => cfg && mostrarVentana(otrosCursos())};
})();
