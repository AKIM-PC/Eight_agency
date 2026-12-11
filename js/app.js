/* Mosaik — logique du site : en-tête et menu, accueil, pages, mosaïque, icônes, animations. Aucune dépendance. */

// Source unique des rubriques côté site. Garder identique à admin/config.yml (options de « Rubrique »).
const CATEGORIES = [
  { slug: 'm-people',     label: 'M.People',     color: '#F472B6', desc: 'Portraits et personnalités' },
  { slug: 'm-musik',      label: 'M.Musik',      color: '#A855F7', desc: 'Musique et clips' },
  { slug: 'm-buzz',       label: 'M.Buzz',       color: '#22C55E', desc: 'Tendances et insolite' },
  { slug: 'm-actualites', label: 'M.Actualites', color: '#FF4D4D', desc: 'Actualités générales' },
  { slug: 'm-style',      label: 'M.Style',      color: '#F59E0B', desc: 'Mode et lifestyle' },
  { slug: 'm-screen',     label: 'M.Screen',     color: '#3B82F6', desc: 'Cinéma et séries' },
  { slug: 'm-culture',    label: 'M.Culture',    color: '#D4A853', desc: 'Arts et patrimoine' },
  { slug: 'm-interview',  label: 'M.Interview',  color: '#06B6D4', desc: 'Entretiens' },
  { slug: 'm-magazine',   label: 'M.Magazine',   color: '#94A3B8', desc: 'Dossiers de fond' },
];

/* ---------- Icônes : jeu Lucide (trait fin, cohérent). Les noms sont ceux de lucide.dev/icons. ---------- */
// Lucide ne contient pas les logos de marques : Instagram, Facebook, YouTube et TikTok sont dessinés dans le même style.
const LUCIDE = {
  'user': '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />',
  'music': '<path d="M21 16V3a1 1 0 0 0-1.28-.96l-10 2.917a1 1 0 0 0-.72.96V19" /><circle cx="18" cy="16" r="3" /><circle cx="6" cy="19" r="3" />',
  'flame': '<path d="M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4" />',
  'newspaper': '<path d="M15 18h-5" /><path d="M18 14h-8" /><path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-4 0v-9a2 2 0 0 1 2-2h2" /><rect width="8" height="4" x="10" y="6" rx="1" />',
  'shirt': '<path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23" />',
  'clapperboard': '<path d="m12.296 3.464 3.02 3.956" /><path d="M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3z" /><path d="M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><path d="m6.18 5.276 3.1 3.899" />',
  'palette': '<path d="M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z" /><circle cx="13.5" cy="6.5" r=".5" fill="currentColor" /><circle cx="17.5" cy="10.5" r=".5" fill="currentColor" /><circle cx="6.5" cy="12.5" r=".5" fill="currentColor" /><circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />',
  'mic': '<path d="M12 19v3" /><path d="M19 10v2a7 7 0 0 1-14 0v-2" /><rect x="9" y="2" width="6" height="13" rx="3" />',
  'book-open': '<path d="M12 5v16" /><path d="M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z" />',
  'play': '<path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />',
  'x': '<path d="M18 6 6 18" /><path d="m6 6 12 12" />',
  'sparkles': '<path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" /><path d="M20 2v4" /><path d="M22 4h-4" /><circle cx="4" cy="20" r="2" />',
  'ticket': '<path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" /><path d="M13 5v2" /><path d="M13 17v2" /><path d="M13 11v2" />',
  'sun': '<circle cx="12" cy="12" r="4" /><path d="M12 2v2" /><path d="M12 20v2" /><path d="m4.93 4.93 1.41 1.41" /><path d="m17.66 17.66 1.41 1.41" /><path d="M2 12h2" /><path d="M20 12h2" /><path d="m6.34 17.66-1.41 1.41" /><path d="m19.07 4.93-1.41 1.41" />',
  'cloud-sun': '<path d="M12 2v2" /><path d="m4.93 4.93 1.41 1.41" /><path d="M20 12h2" /><path d="m19.07 4.93-1.41 1.41" /><path d="M15.947 12.65a4 4 0 0 0-5.925-4.128" /><path d="M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6" />',
  'cloud': '<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9" />',
  'cloud-fog': '<path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" /><path d="M16 17H7" /><path d="M17 21H9" />',
  'cloud-drizzle': '<path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" /><path d="M8 19v1" /><path d="M8 14v1" /><path d="M16 19v1" /><path d="M16 14v1" /><path d="M12 21v1" /><path d="M12 16v1" />',
  'cloud-rain': '<path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" /><path d="M16 14v6" /><path d="M8 14v6" /><path d="M12 16v6" />',
  'cloud-snow': '<path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" /><path d="M8 15h.01" /><path d="M8 19h.01" /><path d="M12 17h.01" /><path d="M12 21h.01" /><path d="M16 15h.01" /><path d="M16 19h.01" />',
  'cloud-lightning': '<path d="M6 16.326A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 .5 8.973" /><path d="m13 12-3 5h4l-3 5" />',
  'snowflake': '<path d="m10 20-1.25-2.5L6 18" /><path d="M10 4 8.75 6.5 6 6" /><path d="m14 20 1.25-2.5L18 18" /><path d="m14 4 1.25 2.5L18 6" /><path d="m17 21-3-6h-4" /><path d="m17 3-3 6 1.5 3" /><path d="M2 12h6.5L10 9" /><path d="m20 10-1.5 2 1.5 2" /><path d="M22 12h-6.5L14 15" /><path d="m4 10 1.5 2L4 14" /><path d="m7 21 3-6-1.5-3" /><path d="m7 3 3 6h4" />',
  'thermometer': '<path d="M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0" />',
  'arrow-left': '<path d="m12 19-7-7 7-7" /><path d="M19 12H5" />',
  'arrow-right': '<path d="M5 12h14" /><path d="m12 5 7 7-7 7" />',
  instagram: '<rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".6" fill="currentColor" />',
  facebook: '<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h4v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />',
  youtube: '<path d="M2.5 17a24.1 24.1 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.6 49.6 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.1 24.1 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.6 49.6 0 0 1-16.2 0A2 2 0 0 1 2.5 17" /><path d="m10 15 5-3-5-3z" />',
  tiktok: '<path d="M16 3c.3 2.6 2 4.4 4.5 4.6v3.1c-1.6 0-3.1-.5-4.5-1.3v6.1a5.4 5.4 0 1 1-5.4-5.4c.3 0 .6 0 .9.1v3.2a2.2 2.2 0 1 0 1.3 2V3z" />',
};

// Une icône par rubrique (menu, accueil, pied de page, titre de rubrique)
const CAT_ICON = {
  'm-people': 'user',
  'm-musik': 'music',
  'm-buzz': 'flame',
  'm-actualites': 'newspaper',
  'm-style': 'shirt',
  'm-screen': 'clapperboard',
  'm-culture': 'palette',
  'm-interview': 'mic',
  'm-magazine': 'book-open',
};

// Fabrique le SVG d'une icône. Un nom inconnu ne produit rien.
const icon = (name, cls = 'ic') => LUCIDE[name]
  ? `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${LUCIDE[name]}</svg>`
  : '';

// Réseaux sociaux du pied de page : icône et couleur de la plateforme au survol
const SOCIAL = {
  Instagram: { color: 'linear-gradient(45deg, #F58529, #DD2A7B 50%, #8134AF)', icon: 'instagram' },
  Facebook: { color: '#1877F2', icon: 'facebook' },
  TikTok: { color: '#FE2C55', icon: 'tiktok' },
  YouTube: { color: '#FF0000', icon: 'youtube' },
};

// Liens du menu, en plus des rubriques
const MENU_LINKS = [
  ['videos.html', 'Vidéos'],
  ['realisations.html', 'Nos réalisations'],
  ['services.html', 'Nos services'],
  ['index.html#partenaires', 'Nos partenaires'],
  ['index.html#newsletter', 'Newsletter'],
  ['a-propos.html', 'À propos'],
  ['contact.html', 'Contact'],
  ['recherche.html', 'Recherche'],
];

// Logo : fichier assets/logo-blanc.png (version blanche, prévue pour fond sombre).
// Si l'image manque, seul le nom « Mosaik » reste affiché.
const LOGO_SRC = 'assets/logo-blanc.png';
// En-tête et menu : logo et nom côte à côte.
const brandHTML = () => `<img class="logo-img" src="${LOGO_SRC}" alt="" onerror="this.remove()"><span class="logo-name">Mosaik</span>`;

// Codes météo WMO (Open-Meteo) : [libellé, icône Lucide]
const WMO = {
  0: ['Ciel dégagé', 'sun'], 1: ['Peu nuageux', 'cloud-sun'], 2: ['Partiellement nuageux', 'cloud-sun'], 3: ['Couvert', 'cloud'],
  45: ['Brouillard', 'cloud-fog'], 48: ['Brouillard givrant', 'cloud-fog'],
  51: ['Bruine légère', 'cloud-drizzle'], 53: ['Bruine', 'cloud-drizzle'], 55: ['Bruine forte', 'cloud-drizzle'],
  56: ['Bruine verglaçante', 'cloud-drizzle'], 57: ['Bruine verglaçante forte', 'cloud-drizzle'],
  61: ['Pluie légère', 'cloud-rain'], 63: ['Pluie', 'cloud-rain'], 65: ['Forte pluie', 'cloud-rain'],
  66: ['Pluie verglaçante', 'cloud-rain'], 67: ['Forte pluie verglaçante', 'cloud-rain'],
  71: ['Neige légère', 'snowflake'], 73: ['Neige', 'snowflake'], 75: ['Forte neige', 'snowflake'], 77: ['Grains de neige', 'snowflake'],
  80: ['Averses légères', 'cloud-rain'], 81: ['Averses', 'cloud-rain'], 82: ['Fortes averses', 'cloud-lightning'],
  85: ['Averses de neige', 'cloud-snow'], 86: ['Fortes averses de neige', 'cloud-snow'],
  95: ['Orage', 'cloud-lightning'], 96: ['Orage avec grêle', 'cloud-lightning'], 99: ['Orage violent avec grêle', 'cloud-lightning'],
};

/* ---------- Utilitaires ---------- */
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const day = d => String(d ?? '').slice(0, 10);
const fmtDate = d => day(d)
  ? new Date(day(d) + 'T12:00:00').toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })
  : '';
const fmtShort = d => day(d)
  ? new Date(day(d) + 'T12:00:00').toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })
  : '—';
const byDate = (a, b) => day(b.date).localeCompare(day(a.date));
const catOf = slug => CATEGORIES.find(c => c.slug === slug) || { slug, label: slug || 'Mosaik', color: '#888' };
const ico = slug => CAT_ICON[slug] ? `<span class="ico" aria-hidden="true">${icon(CAT_ICON[slug])}</span>` : '';
const hideIfEmpty = (id, list) => { const el = $(id); if (el && !list.length) el.hidden = true; };
const arrow = dir => icon(dir === 'left' ? 'arrow-left' : 'arrow-right', 'ic ic-inline');

// Sélection : les contenus cochés dans l'admin (champ donné) d'abord, puis les plus récents
const selection = (items, flag) => [
  ...items.filter(i => i[flag]).sort(byDate),
  ...items.filter(i => !i[flag]).sort(byDate),
];

// Vignettes « mozaïque » : grille de tuiles, à la manière du logo.
// Le motif dépend du contenu : il reste le même d'une visite à l'autre.
const hashStr = s => { let h = 7; for (const c of String(s)) h = (Math.imul(h, 31) + c.charCodeAt(0)) >>> 0; return h; };
const mosaic = (seed, cls = 'media', cols, rows) => {
  const h = hashStr(seed);
  const c = cols ?? [3, 4, 5][h % 3];
  const r = rows ?? [2, 3][(h >>> 4) % 2];
  return `class="${cls} mz mz-${(h >>> 8) % 4}" style="--cols:${c};--rows:${r}"`;
};

function setMeta(name, content) {
  let m = document.querySelector(`meta[name="${name}"]`);
  if (!m) { m = document.createElement('meta'); m.name = name; document.head.appendChild(m); }
  m.content = content;
}

const cache = new Map();
function getJSON(url) {
  if (!cache.has(url)) {
    cache.set(url, fetch(url).then(r => {
      if (!r.ok) throw new Error(`${url} : ${r.status}`);
      return r.json();
    }));
  }
  return cache.get(url);
}

// Liste d'un fichier de contenu (services, réalisations, partenaires). Vide si le fichier manque.
const loadList = name => getJSON(`content/${name}.json`).then(d => d.items || []).catch(() => []);

async function loadAll() {
  const [a, v] = await Promise.all([getJSON('content/articles.json'), getJSON('content/videos.json')]);
  return {
    articles: (a.items || []).map(x => ({ ...x, type: 'article' })),
    videos: (v.items || []).map(x => ({ ...x, type: 'video' })),
  };
}

/* ---------- Vidéos : lien YouTube (non répertorié) ou fichier direct ---------- */
function parseVideo(url) {
  const u = String(url || '').trim();
  if (!u) return null;
  const yt = u.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/))([\w-]{11})/);
  if (yt) return { kind: 'youtube', id: yt[1] };
  if (/\.(mp4|webm|mov)(\?|#|$)/i.test(u)) return { kind: 'video', src: u };
  if (/\.(mp3|m4a|ogg|wav|aac)(\?|#|$)/i.test(u)) return { kind: 'audio', src: u };
  return { kind: 'link', src: u };
}

function ytThumb(url) {
  const v = parseVideo(url);
  return v?.kind === 'youtube' ? `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg` : '';
}

// Image d'un contenu : celle saisie dans l'admin, sinon la miniature YouTube pour une vidéo
const mediaOf = item => item.image || (item.type === 'video' ? ytThumb(item.video_url) : '');

function playerHTML(item) {
  const v = parseVideo(item.video_url);
  if (!v) return '<div class="player ph"><p>Vidéo à renseigner dans l’administration</p></div>';

  if (v.kind === 'youtube') {
    return `<div class="player"><iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(v.id)}"
      title="${esc(item.title)}" loading="lazy" allow="encrypted-media; picture-in-picture" allowfullscreen></iframe></div>`;
  }
  if (v.kind === 'video') {
    return `<div class="player"><video controls playsinline preload="metadata" src="${esc(v.src)}"${item.image ? ` poster="${esc(item.image)}"` : ''}></video></div>`;
  }
  if (v.kind === 'audio') {
    return `<div style="background:var(--card);border-radius:var(--radius);padding:18px;margin:0 0 26px">
      <audio controls preload="metadata" src="${esc(v.src)}" style="width:100%"></audio></div>`;
  }
  return `<p><a href="${esc(v.src)}" target="_blank" rel="noopener">Ouvrir le lien</a></p>`;
}

/* ---------- En-tête et menu ---------- */
function menuHTML() {
  const rub = CATEGORIES.map((c, i) => `
    <a href="rubrique.html?c=${c.slug}" style="--cat:${c.color};--i:${i}">
      <span class="mr-ico" aria-hidden="true">${icon(CAT_ICON[c.slug])}</span>
      <span class="mr-txt"><strong>${c.label}</strong><small>${esc(c.desc)}</small></span>
    </a>`).join('');
  const more = MENU_LINKS.map(([href, label], i) =>
    `<a href="${href}" style="--i:${CATEGORIES.length + i}">${label}</a>`).join('');

  return `
    <div class="menu" id="menu" role="dialog" aria-modal="true" aria-label="Menu du site" aria-hidden="true">
      <div class="wrap menu-in">
        <div class="menu-top">
          <a class="logo" href="index.html" aria-label="Mosaik, accueil">${brandHTML()}</a>
          <button class="menu-close" type="button">Fermer ${icon('x', 'ic ic-inline')}</button>
        </div>
        <form class="menu-search" action="recherche.html" method="get" role="search">
          <input type="search" name="q" placeholder="Rechercher…" aria-label="Rechercher">
          <button type="submit">Chercher</button>
        </form>
        <p class="menu-title">Rubriques</p>
        <nav class="menu-rub" aria-label="Rubriques">${rub}</nav>
        <p class="menu-title">Mosaik</p>
        <nav class="menu-more" aria-label="Pages">${more}</nav>
      </div>
    </div>`;
}

function renderHeader() {
  $('site-header').innerHTML = `
    <header class="site-header">
      <div class="wrap bar">
        <a class="logo" href="index.html" aria-label="Mosaik, accueil">${brandHTML()}</a>
        <div class="bar-right">
          <div class="weather-compact" data-weather="compact" aria-live="polite"></div>
          <button id="menu-toggle" class="menu-toggle" type="button" aria-expanded="false" aria-controls="menu">
            <span class="mt-lines" aria-hidden="true"><i></i><i></i><i></i></span>
            <span>Menu</span>
          </button>
        </div>
      </div>
    </header>
    ${menuHTML()}`;
}

// Ouverture et fermeture du menu : clic, Échap, Tab reste dans le menu, retour du focus au bouton
function initMenu() {
  const btn = $('menu-toggle');
  const menu = $('menu');
  if (!btn || !menu) return;
  const closeBtn = menu.querySelector('.menu-close');

  const set = open => {
    menu.classList.toggle('open', open);
    menu.setAttribute('aria-hidden', String(!open));
    btn.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('menu-open', open);
    if (open) setTimeout(() => closeBtn.focus({ preventScroll: true }), 80);
    else btn.focus({ preventScroll: true });
  };

  btn.addEventListener('click', () => set(!menu.classList.contains('open')));
  closeBtn.addEventListener('click', () => set(false));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && menu.classList.contains('open')) set(false);
  });
  menu.addEventListener('keydown', e => {
    if (e.key !== 'Tab') return;
    const f = [...menu.querySelectorAll('a[href], button, input')];
    const first = f[0];
    const last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
  // Un lien vers une ancre (ex. index.html#newsletter) referme le menu
  menu.addEventListener('click', e => {
    if (e.target.closest('a[href*="#"]')) set(false);
  });
}

function renderFooter(site) {
  // Ordre demandé : Instagram, Facebook, TikTok, YouTube. Un réseau sans lien apparaît en grisé.
  const socials = [
    ['Instagram', site.instagram],
    ['Facebook', site.facebook],
    ['TikTok', site.tiktok],
    ['YouTube', site.youtube],
  ];
  $('site-footer').innerHTML = `
    <footer class="site-footer">
      <div class="wrap foot">
        <div>
          <p class="foot-logo">${brandHTML()}</p>
          <p>${esc(site.tagline || '')}</p>
        </div>
        <div>
          <h4>Explorer</h4>
          <a href="videos.html">Vidéos</a>
          <a href="realisations.html">Nos réalisations</a>
          <a href="services.html">Nos services</a>
          <a href="recherche.html">Recherche</a>
          <a href="a-propos.html">À propos</a>
        </div>
        <div>
          <h4>Rubriques</h4>
          ${CATEGORIES.map(c => `<a href="rubrique.html?c=${c.slug}">${ico(c.slug)}${c.label}</a>`).join('')}
        </div>
        <div>
          <h4>Suivez-nous</h4>
          <div class="social">
            ${socials.map(([n, u]) => u
              ? `<a class="soc" style="--brand:${SOCIAL[n].color}" href="${esc(u)}" target="_blank" rel="noopener" aria-label="${n}" title="${n}">${icon(SOCIAL[n].icon)}</a>`
              : `<span class="soc is-empty" aria-disabled="true" aria-label="${n} : lien à venir" title="${n} : lien à renseigner">${icon(SOCIAL[n].icon)}</span>`).join('')}
          </div>
        </div>
      </div>
      <div class="wrap legal">
        <p>© ${new Date().getFullYear()} Mosaik. Tous droits réservés.</p>
        <nav class="legal-links" aria-label="Informations légales">
          <a href="confidentialite.html">Politique de confidentialité</a>
          <a href="cookies.html">Cookies</a>
          <a href="services.html">Nos services</a>
          <a href="contact.html">Contact</a>
        </nav>
      </div>
    </footer>`;
}

/* ---------- Cartes ---------- */
function card(item, { big = false, excerpt = false } = {}) {
  const cat = catOf(item.category);
  const isVideo = item.type === 'video';
  const img = mediaOf(item);
  return `
    <a class="card${big ? ' card-big' : ''}" href="article.html?id=${encodeURIComponent(item.id)}">
      <div ${mosaic(item.id || item.title)}>
        ${img ? `<img src="${esc(img)}" alt="${esc(item.title)}" loading="lazy">` : `<div class="ph" style="--cat:${cat.color}"></div>`}
        ${isVideo ? `<span class="play" aria-hidden="true">${icon('play')}</span>` : ''}
      </div>
      <div class="body">
        <span class="tag" style="--cat:${cat.color}">${esc(cat.label)}</span>
        <h3>${esc(item.title)}</h3>
        ${excerpt ? `<p>${esc(item.excerpt || '')}</p>` : ''}
        <time datetime="${esc(day(item.date))}">${fmtDate(item.date)}</time>
      </div>
    </a>`;
}

// Carte « service » : icône Lucide (nom saisi dans l'admin), titre, description
const svcCard = (s, i) => `
  <article class="svc rv" style="--d:${i * 80}ms">
    <span class="svc-ico" aria-hidden="true">${icon(LUCIDE[s.icon] ? s.icon : 'sparkles')}</span>
    <h3>${esc(s.title)}</h3>
    <p>${esc(s.description || '')}</p>
  </article>`;

// Carte « réalisation » : image en mosaïque, client, date. Cliquable seulement si un lien est renseigné.
const workCard = (w, i) => {
  const inner = `
    <div ${mosaic(w.id || w.title)}>
      ${w.image ? `<img src="${esc(w.image)}" alt="${esc(w.title)}" loading="lazy">` : '<div class="ph"></div>'}
    </div>
    <div class="body">
      <span class="tag">Réalisation${w.client ? ' · ' + esc(w.client) : ''}</span>
      <h3>${esc(w.title)}</h3>
      ${w.description ? `<p>${esc(w.description)}</p>` : ''}
      ${w.date ? `<time datetime="${esc(day(w.date))}">${fmtDate(w.date)}</time>` : ''}
    </div>`;
  const style = `style="--d:${i * 80}ms"`;
  return w.url
    ? `<a class="card rv" ${style} href="${esc(w.url)}" target="_blank" rel="noopener">${inner}</a>`
    : `<div class="card rv" ${style}>${inner}</div>`;
};

function paginate(items, baseUrl) {
  const perPage = 9;
  const total = Math.max(1, Math.ceil(items.length / perPage));
  const asked = parseInt(new URLSearchParams(location.search).get('p') || '1', 10) || 1;
  const cur = Math.min(Math.max(asked, 1), total);
  const slice = items.slice((cur - 1) * perPage, cur * perPage);

  $('content').innerHTML = slice.length
    ? slice.map(i => card(i)).join('')
    : '<p class="muted">Aucun contenu pour le moment.</p>';

  const link = n => `${baseUrl}${baseUrl.includes('?') ? '&' : '?'}p=${n}`;
  $('pagination').innerHTML = total > 1
    ? `${cur > 1 ? `<a href="${link(cur - 1)}">${arrow('left')} Précédent</a>` : ''}
       <span>Page ${cur} / ${total}</span>
       ${cur < total ? `<a href="${link(cur + 1)}">Suivant ${arrow('right')}</a>` : ''}`
    : '';
}

/* ---------- Météo (Open-Meteo, sans clé) ---------- */
let weatherReq = null;

function renderWeather(site) {
  const els = document.querySelectorAll('[data-weather]');
  if (!els.length) return;

  const fail = () => els.forEach(el => {
    el.innerHTML = el.dataset.weather === 'compact' ? '' : '<span class="w-off">Météo indisponible</span>';
  });
  if (site.latitude == null || site.longitude == null) return fail();

  weatherReq ??= fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${site.latitude}&longitude=${site.longitude}` +
    `&current=temperature_2m,weather_code,wind_speed_10m&timezone=auto`
  ).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); });

  weatherReq.then(d => {
    const c = d.current;
    const [label, name] = WMO[c.weather_code] || ['Conditions variables', 'thermometer'];
    const temp = Math.round(c.temperature_2m);
    const wind = Math.round(c.wind_speed_10m);
    const time = String(c.time).slice(11, 16);

    els.forEach(el => {
      el.innerHTML = el.dataset.weather === 'compact'
        ? `<span class="w-ico" aria-hidden="true">${icon(name)}</span><strong>${temp}°C</strong>`
        : `<div class="w-card">
             <div class="w-main">
               <span class="w-ico big" aria-hidden="true">${icon(name)}</span>
               <div><div class="w-temp">${temp}°C</div><div>${label}</div></div>
             </div>
             <div class="w-meta">${esc(site.city)}${site.country ? ', ' + esc(site.country) : ''} · Vent ${wind} km/h · Mis à jour à ${time}</div>
           </div>`;
    });
  }).catch(fail);
}

/* ---------- Accueil ---------- */

// Carrousel du haut : contenus cochés « À la une » (3 affichés), avec cartes de navigation
let heroTimer = null;

function renderHero(items) {
  const hero = $('hero');
  if (!items.length) { hero.remove(); return; }

  hero.innerHTML = `
    ${items.map((it, i) => {
      const cat = catOf(it.category);
      const img = mediaOf(it);
      const tag = i === 0 ? 'h1' : 'h2';
      const href = `article.html?id=${encodeURIComponent(it.id)}`;
      return `
        <article class="hero-slide${i === 0 ? ' active' : ''}" style="--cat:${cat.color}">
          <div class="hero-media">${img ? `<img src="${esc(img)}" alt="" ${i ? 'loading="lazy"' : ''}>` : ''}</div>
          <div class="wrap hero-inner">
            <div class="hero-txt">
              <span class="pill">${ico(it.category)}${esc(cat.label)}</span>
              <${tag}><a href="${href}">${esc(it.title)}</a></${tag}>
              <p>${esc(it.excerpt || it.description || '')}</p>
              <div class="hero-actions">
                <a class="btn btn-lime" href="${href}">${it.type === 'video' ? 'Regarder' : 'Lire'} ${arrow('right')}</a>
                <a class="btn btn-ghost" href="videos.html">Voir les vidéos</a>
              </div>
            </div>
          </div>
        </article>`;
    }).join('')}
    <div class="wrap hero-cards" aria-label="Sélection à la une">
      ${items.map((it, i) => {
        const cat = catOf(it.category);
        const img = mediaOf(it);
        return `
        <button type="button" class="hcard${i === 0 ? ' on' : ''}" style="--cat:${cat.color}" data-i="${i}" aria-pressed="${i === 0}">
          <span ${mosaic(it.id || it.title, 'hcard-img', 3, 2)}>${img ? `<img src="${esc(img)}" alt="" loading="lazy">` : ''}</span>
          <span class="hcard-txt"><small>${esc(cat.label)}</small><strong>${esc(it.title)}</strong></span>
        </button>`;
      }).join('')}
    </div>`;

  const slides = [...hero.querySelectorAll('.hero-slide')];
  const cards = [...hero.querySelectorAll('.hcard')];
  if (slides.length < 2) { hero.querySelector('.hero-cards')?.remove(); return; }

  let cur = 0;
  const show = n => {
    cur = (n + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle('active', i === cur));
    cards.forEach((c, i) => { c.classList.toggle('on', i === cur); c.setAttribute('aria-pressed', String(i === cur)); });
  };
  const restart = () => { clearInterval(heroTimer); heroTimer = setInterval(() => show(cur + 1), 7000); };

  cards.forEach((c, i) => c.addEventListener('click', () => { show(i); restart(); }));
  show(0);
  restart();
}

// Chiffres clés calculés à partir des contenus publiés. Les nombres s'affichent en comptant.
function renderStats(A, V) {
  const last = [...A, ...V].sort(byDate)[0];
  const stats = [
    [A.length, 'Articles publiés'],
    [V.length, 'Vidéos à la demande'],
    [CATEGORIES.length, 'Rubriques'],
    [fmtShort(last?.date), 'Dernière publication'],
  ];
  $('stats').innerHTML = stats.map(([v, l]) =>
    `<div class="stat"><b${typeof v === 'number' ? ` data-count="${v}"` : ''}>${v}</b><span>${l}</span></div>`
  ).join('');
}

function initCounters() {
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const run = el => {
    const end = Number(el.dataset.count);
    const t0 = performance.now();
    const dur = 1400;
    el.textContent = '0';
    const tick = now => {
      const p = Math.min((now - t0) / dur, 1);
      el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  const io = new IntersectionObserver(entries => entries.forEach(en => {
    if (en.isIntersecting) { run(en.target); io.unobserve(en.target); }
  }), { threshold: 0.6 });
  document.querySelectorAll('[data-count]').forEach(el => io.observe(el));
}

// Panneaux des rubriques : un clic ouvre la rubrique avec animation.
// Chaque panneau affiche son contenu « À la une », sinon le plus récent.
function renderAccordion(A, V) {
  const pool = [...A, ...V];
  $('acc').innerHTML = CATEGORIES.map((c, i) => {
    const it = selection(pool.filter(x => x.category === c.slug), 'featured')[0];
    const img = it ? mediaOf(it) : '';
    return `
      <div class="acc-item${i === 0 ? ' open' : ''}" role="button" tabindex="0"
           aria-expanded="${i === 0}" style="--cat:${c.color}">
        <div class="acc-media">${img ? `<img src="${esc(img)}" alt="" loading="lazy">` : ''}</div>
        <span class="acc-ico" aria-hidden="true">${icon(CAT_ICON[c.slug])}</span>
        <span class="acc-name">${c.label}</span>
        <div class="acc-body">
          <span class="tag">${c.label}</span>
          ${it
            ? `<h3><a href="article.html?id=${encodeURIComponent(it.id)}">${esc(it.title)}</a></h3>
               <p>${esc(it.excerpt || it.description || '')}</p>`
            : `<h3>${esc(c.desc)}</h3><p>Aucun contenu pour le moment.</p>`}
          <a class="acc-more" href="rubrique.html?c=${c.slug}">Toute la rubrique ${arrow('right')}</a>
        </div>
      </div>`;
  }).join('');

  const panels = [...document.querySelectorAll('.acc-item')];
  const openPanel = el => panels.forEach(p => {
    const on = p === el;
    p.classList.toggle('open', on);
    p.setAttribute('aria-expanded', String(on));
  });
  panels.forEach(el => {
    el.addEventListener('click', e => {
      if (!el.classList.contains('open')) { e.preventDefault(); openPanel(el); }
    });
    el.addEventListener('keydown', e => {
      if ((e.key === 'Enter' || e.key === ' ') && !el.classList.contains('open')) {
        e.preventDefault();
        openPanel(el);
      }
    });
  });
}

// Bande « Derniers articles » avec flèches
function renderLatest(A) {
  const track = $('latest-track');
  track.innerHTML = A.length
    ? A.slice(0, 8).map(a => card(a)).join('')
    : '<p class="muted">Aucun article pour le moment.</p>';

  $('latest-prev').innerHTML = icon('arrow-left');
  $('latest-next').innerHTML = icon('arrow-right');
  const step = () => (track.querySelector('.card')?.offsetWidth || 280) + 18;
  $('latest-prev').onclick = () => track.scrollBy({ left: -step(), behavior: 'smooth' });
  $('latest-next').onclick = () => track.scrollBy({ left: step(), behavior: 'smooth' });
}

// Encart « Magazine du mois » : contenu coché dans l'admin, sinon le plus récent de la rubrique Magazine
function renderMag(A, V) {
  const pool = [...A, ...V];
  const it = pool.filter(i => i.magazine_mois).sort(byDate)[0]
    || pool.filter(i => i.category === 'm-magazine').sort(byDate)[0];
  const box = $('mag-box');
  if (!it) { box.hidden = true; return; }

  const img = mediaOf(it);
  const href = `article.html?id=${encodeURIComponent(it.id)}`;
  box.innerHTML = `
    <span class="pill">${ico('m-magazine')}Magazine du mois</span>
    <a href="${href}" aria-label="${esc(it.title)}" ${mosaic(it.id || it.title, 'mag-img', 4, 3)}>${img ? `<img src="${esc(img)}" alt="" loading="lazy">` : ''}</a>
    <h3>${esc(it.title)}</h3>
    <p>${esc(it.excerpt || it.description || '')}</p>
    <time datetime="${esc(day(it.date))}">${fmtDate(it.date)}</time>
    <a class="btn" href="${href}">${it.type === 'video' ? 'Regarder' : 'Lire le magazine'} ${arrow('right')}</a>`;
}

// Partenaires : bande qui défile. Le contenu est répété pour une boucle continue.
function renderPartners(list) {
  const el = $('partners');
  if (!el || !list.length) return;
  const reps = Math.max(1, Math.ceil(8 / list.length));
  const set = Array.from({ length: reps }).flatMap(() => list).map(p => {
    const inner = p.logo
      ? `<img src="${esc(p.logo)}" alt="${esc(p.name)}" loading="lazy">`
      : `<span>${esc(p.name)}</span>`;
    return p.url
      ? `<a class="partner" href="${esc(p.url)}" target="_blank" rel="noopener" title="${esc(p.name)}">${inner}</a>`
      : `<span class="partner" title="${esc(p.name)}">${inner}</span>`;
  }).join('');
  el.innerHTML = `<div class="marquee-set">${set}</div><div class="marquee-set" aria-hidden="true">${set}</div>`;
}

// Newsletter : envoi vers le lien fourni dans site.json (champ newsletter_url), sinon message d'attente
function setupNewsletter(site) {
  const form = $('news-form');
  if (!form) return;
  const msg = $('news-msg');

  form.addEventListener('submit', async e => {
    e.preventDefault();
    const url = String(site.newsletter_url || '').trim();
    if (!url) {
      msg.textContent = 'Les inscriptions ouvriront très bientôt. Merci de revenir !';
      return;
    }
    const btn = form.querySelector('button[type="submit"]');
    btn.disabled = true;
    msg.textContent = 'Envoi en cours…';
    try {
      await fetch(url, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(new FormData(form)),
      });
      form.reset();
      msg.textContent = 'Merci ! Vérifiez votre boîte mail pour confirmer votre inscription.';
    } catch {
      msg.textContent = 'Une erreur est survenue. Réessayez plus tard.';
    } finally {
      btn.disabled = false;
    }
  });
}

async function renderHome(site) {
  const [{ articles, videos }, services, works, partners] = await Promise.all([
    loadAll(),
    loadList('services'),
    loadList('realisations'),
    loadList('partenaires'),
  ]);
  const A = [...articles].sort(byDate);
  const V = [...videos].sort(byDate);

  // À la une : articles cochés, et vidéos cochées ; complété par les plus récents
  renderHero(selection([...A, ...V.filter(v => v.featured)], 'featured').slice(0, 3));
  renderStats(A, V);
  renderAccordion(A, V);
  renderLatest(A);
  renderMag(A, V);
  initCounters();

  $('latest-videos').innerHTML = V.length
    ? V.slice(0, 3).map(v => card(v)).join('')
    : '<p class="muted">Aucune vidéo pour le moment.</p>';

  $('services-list').innerHTML = services.slice(0, 4).map(svcCard).join('');
  hideIfEmpty('services', services);

  $('works').innerHTML = works.slice(0, 3).map(workCard).join('');
  hideIfEmpty('realisations', works);

  renderPartners(partners);
  hideIfEmpty('partenaires', partners);

  setupNewsletter(site);
}

/* ---------- Pages de liste ---------- */
async function renderRubrique() {
  const slug = new URLSearchParams(location.search).get('c');
  const cat = CATEGORIES.find(c => c.slug === slug);

  if (!cat) {
    $('page-title').textContent = 'Rubrique introuvable';
    $('content').innerHTML = `<p class="muted"><a href="index.html">${arrow('left')} Retour à l’accueil</a></p>`;
    return;
  }

  document.title = `${cat.label} — Mosaik`;
  document.querySelector('.page-head').style.setProperty('--cat', cat.color);
  $('page-title').innerHTML = `${ico(cat.slug)}${esc(cat.label)}`;
  $('page-desc').textContent = cat.desc;

  const { articles, videos } = await loadAll();
  const items = [...articles, ...videos].filter(i => i.category === slug).sort(byDate);
  paginate(items, `rubrique.html?c=${encodeURIComponent(slug)}`);
}

async function renderVideos() {
  const { videos } = await loadAll();
  paginate([...videos].sort(byDate), 'videos.html');
}

async function renderServicesPage() {
  const list = await loadList('services');
  $('services-list').innerHTML = list.length
    ? list.map(svcCard).join('')
    : '<p class="muted">Aucun service pour le moment.</p>';
}

async function renderWorksPage() {
  const list = await loadList('realisations');
  $('works').innerHTML = list.length
    ? [...list].sort(byDate).map(workCard).join('')
    : '<p class="muted">Aucune réalisation pour le moment.</p>';
}

async function renderSearch() {
  const q = (new URLSearchParams(location.search).get('q') || '').trim();
  $('q-input').value = q;

  if (!q) {
    $('page-title').textContent = 'Recherche';
    $('content').innerHTML = '';
    return;
  }

  const { articles, videos } = await loadAll();
  const n = q.toLowerCase();
  const hits = [...articles, ...videos]
    .filter(i => [i.title, i.excerpt, i.description, i.body, (i.tags || []).join(' ')]
      .join(' ').toLowerCase().includes(n))
    .sort(byDate);

  document.title = `Recherche : ${q} — Mosaik`;
  $('page-title').textContent = `Résultats pour « ${q} »`;
  $('page-desc').textContent = `${hits.length} résultat${hits.length > 1 ? 's' : ''}`;
  paginate(hits, `recherche.html?q=${encodeURIComponent(q)}`);
}

/* ---------- Article et vidéo ---------- */
async function renderArticle() {
  const id = new URLSearchParams(location.search).get('id');
  const { articles, videos } = await loadAll();
  const all = [...articles, ...videos];
  const item = all.find(i => i.id === id);
  const el = $('article');

  if (!item) {
    el.innerHTML = `<p>Contenu introuvable.</p><p><a href="index.html">${arrow('left')} Retour à l’accueil</a></p>`;
    return;
  }

  const cat = catOf(item.category);
  document.title = `${item.title} — Mosaik`;
  setMeta('description', item.excerpt || item.description || '');

  const media = item.type === 'video'
    ? playerHTML(item)
    : item.image ? `<img class="hero-img" src="${esc(item.image)}" alt="${esc(item.title)}">` : '';

  const text = item.body || item.description || item.excerpt || '';
  const paras = text.split(/\n\s*\n/).map(p => p.trim()).filter(Boolean).map(p => `<p>${esc(p)}</p>`).join('');
  const tags = (item.tags || []).map(t => `<span class="chip">#${esc(t)}</span>`).join('');

  const url = encodeURIComponent(location.href.split('#')[0]);
  const title = encodeURIComponent(item.title);

  const related = all
    .filter(i => i.category === item.category && i.id !== item.id)
    .sort(byDate)
    .slice(0, 3);

  el.innerHTML = `
    <article class="article">
      <span class="tag" style="--cat:${cat.color}">
        <a href="rubrique.html?c=${encodeURIComponent(item.category)}">${ico(item.category)}${esc(cat.label)}</a>
      </span>
      <h1>${esc(item.title)}</h1>
      <p class="byline">${item.author ? `Par ${esc(item.author)} · ` : ''}<time datetime="${esc(day(item.date))}">${fmtDate(item.date)}</time></p>
      ${media}
      <div class="prose">${paras}</div>
      <div>${tags}</div>
      <div class="share" aria-label="Partager">
        <a href="https://www.facebook.com/sharer/sharer.php?u=${url}" target="_blank" rel="noopener">Facebook</a>
        <a href="https://twitter.com/intent/tweet?url=${url}&text=${title}" target="_blank" rel="noopener">X</a>
        <a href="https://wa.me/?text=${title}%20${url}" target="_blank" rel="noopener">WhatsApp</a>
      </div>
    </article>
    ${related.length ? `
      <section class="related">
        <div class="section-head"><h2>Dans la même rubrique</h2></div>
        <div class="grid grid-3">${related.map(r => card(r)).join('')}</div>
      </section>` : ''}`;
}

/* ---------- Apparitions au défilement ---------- */
// Les éléments marqués .reveal, .rv ou une carte de grille apparaissent quand ils entrent à l'écran.
function initReveal() {
  const els = document.querySelectorAll('.reveal, .rv, .grid > .card');
  if (!('IntersectionObserver' in window)) { els.forEach(el => el.classList.add('in')); return; }
  const io = new IntersectionObserver(entries => entries.forEach(en => {
    if (en.isIntersecting) {
      en.target.classList.add('in');
      io.unobserve(en.target);
    }
  }), { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  els.forEach(el => io.observe(el));

  // Un défilement rapide ou un lien d'ancre peut dépasser un élément sans que l'observateur le signale :
  // au défilement, on révèle aussi ceux qui sont déjà passés au-dessus de l'écran.
  let queued = false;
  const catchUp = () => {
    queued = false;
    els.forEach(el => {
      if (!el.classList.contains('in') && el.getBoundingClientRect().top < innerHeight) el.classList.add('in');
    });
  };
  addEventListener('scroll', () => {
    if (!queued) { queued = true; requestAnimationFrame(catchUp); }
  }, { passive: true });
}

/* ---------- Routage et démarrage ---------- */
const routes = {
  home: renderHome,
  rubrique: renderRubrique,
  videos: renderVideos,
  recherche: renderSearch,
  article: renderArticle,
  services: renderServicesPage,
  realisations: renderWorksPage,
};

// Icône de l'onglet du navigateur : assets/favicon.png. Remplacer ce fichier suffit, sans toucher au code.
function setFavicon() {
  let link = document.querySelector('link[rel="icon"]');
  if (!link) {
    link = document.createElement('link');
    link.rel = 'icon';
    document.head.appendChild(link);
  }
  link.type = 'image/png';
  link.href = 'assets/favicon.png';
}

async function init() {
  document.documentElement.classList.add('js');
  setFavicon();

  let site = {};
  try { site = await getJSON('content/site.json'); } catch (e) { console.warn(e); }

  renderHeader();
  renderFooter(site);
  initMenu();
  renderWeather(site);

  const route = routes[document.body.dataset.page];
  if (route) {
    try {
      await route(site);
    } catch (e) {
      console.error(e);
      document.querySelector('main')?.insertAdjacentHTML('afterbegin',
        '<p class="error">Impossible de charger le contenu. Réessayez plus tard.</p>');
    }
  }

  initReveal();
}

document.addEventListener('DOMContentLoaded', init);
