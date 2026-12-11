/* Mémoire de la langue sur les pages en anglais seulement (Home, index
   Imagines, Contact(us) dessins, galeries Tabulae).
   On retient la langue de la page d'où l'on arrive (fr, es, ro ou en) et
   on réécrit les liens vers les pages qui existent en 4 langues
   (Index musique, Propositum, Contact, mentions légales…), pour ne pas
   perdre la langue en passant par la partie dessins. Les liens du HTML
   restent en anglais (moteurs de recherche, navigateurs sans JS). */
(function () {
  var KEY = 'cs-lang', LANGS = ['fr', 'es', 'ro'];
  var PAGES = ['audio', 'video', 'codex', 'argumentum', 'agenda', 'contact', 'comodoro', 'mentions-legales', 'propositum'];

  function langOf(path) {
    var f = path.split('/').pop() || 'index.html';
    var m = f.match(/^(?:index|audio|video|codex|argumentum|agenda|contact|comodoro|mentions-legales|propositum)-(fr|es|ro)\.html$/);
    if (m) return m[1];
    if (f === 'index-page.html' || PAGES.indexOf(f.replace(/\.html$/, '')) !== -1) return 'en';
    return null; /* page en anglais seulement : ne dit rien de la langue choisie */
  }

  var lang = null;
  try {
    var ref = document.referrer && new URL(document.referrer);
    if (ref && ref.origin === location.origin) lang = langOf(ref.pathname);
  } catch (e) {}
  try {
    if (lang) localStorage.setItem(KEY, lang); else lang = localStorage.getItem(KEY);
  } catch (e) {}
  if (LANGS.indexOf(lang) === -1) return;

  var links = document.querySelectorAll('a[href]');
  for (var i = 0; i < links.length; i++) {
    var a = links[i], href = a.getAttribute('href');
    var m = href.match(/^([a-z-]+)\.html(#.*)?$/);
    if (!m) continue;
    var hash = m[2] || '';
    if (m[1] === 'index-page') a.setAttribute('href', 'index-' + lang + '.html' + hash);
    else if (PAGES.indexOf(m[1]) !== -1) a.setAttribute('href', m[1] + '-' + lang + '.html' + hash);
  }
})();
