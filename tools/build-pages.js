/* Build estático das páginas de roteiro e de passeios de 1 dia.
   Uso: node tools/build-pages.js
   Fonte: assets/js/roteiros-data.js */
"use strict";

var fs = require("fs");
var path = require("path");

require(path.join(__dirname, "..", "assets", "js", "roteiros-data.js"));
var CH = globalThis.CHAPADA;
var SITE = CH.site;
var ROTEIROS = CH.roteiros;
var PASSEIOS = CH.passeios;
var BASE = SITE.url.replace(/\/$/, "");
var OUT = path.join(__dirname, "..", "roteiros");

if (!fs.existsSync(OUT)) fs.mkdirSync(OUT, { recursive: true });

/* ---------- helpers ---------- */
function esc(value) {
  return String(value == null ? "" : value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
function absSrc(src) {
  return BASE + "/" + String(src).replace(/^\/+/, "");
}
function meta(text, max) {
  var clean = String(text || "").replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  return clean.slice(0, max - 1).replace(/\s+\S*$/, "") + "…";
}
function jsonld(value) {
  return JSON.stringify(value, null, 2).replace(/</g, "\\u003c");
}

var I = {
  arrow: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  back: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 18l-6-6 6-6"/></svg>',
  wa: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21"/><path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1"/></svg>',
  check: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',
  info: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg>',
  chevron: '<svg class="day-item__chev" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',
  car: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/></svg>',
  card: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></svg>',
  trail: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m8 3 4 8 5-5 5 15H2L8 3Z"/></svg>',
  house: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 21h18M5 21V8l7-5 7 5v13"/><path d="M9 21v-6h6v6"/></svg>',
  hiker: '<svg class="ritmo-ico" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="13.4" cy="4" r="1.9"/><rect x="6.2" y="7" width="3.8" height="7.4" rx="1.8"/><path d="M12.5 6.5 11.1 11.6"/><path d="M12.3 8.3 16.7 11.2"/><path d="M17.1 9.3 18.1 20.3"/><path d="M11.1 11.6 13.9 14.9 14.7 19.9"/><path d="M11.1 11.6 8.5 14.8 6.7 19.5"/></svg>'
};

function ritmoClass(route) {
  var level = route && route.levels && route.levels[0] ? route.levels[0] : "moderado";
  return "ritmo-" + level;
}
function ritmoTag(route, text) {
  if (!text) return "";
  return '<span class="tag-ritmo ' + esc(ritmoClass(route)) + '">' + I.hiker + esc(text) + "</span>";
}
function isRitmoLabel(label) {
  return label === "Ritmo" || label === "Dificuldade";
}

/* ---------- shared chrome ---------- */
function head(opts) {
  return (
    '<!doctype html>\n' +
    '<html lang="pt-BR" class="no-js" data-root="' + opts.root + '">\n' +
    "<head>\n" +
    '  <meta charset="utf-8">\n' +
    '  <meta name="viewport" content="width=device-width, initial-scale=1">\n' +
    '  <script>document.documentElement.classList.replace("no-js", "js");</script>\n\n' +
    "  <title>" + esc(opts.title) + "</title>\n" +
    '  <meta name="description" content="' + esc(opts.description) + '">\n' +
    '  <link rel="canonical" href="' + esc(opts.canonical) + '">\n\n' +
    '  <meta property="og:type" content="' + (opts.type || "website") + '">\n' +
    '  <meta property="og:locale" content="pt_BR">\n' +
    '  <meta property="og:site_name" content="Chapada Diamantina Oficial">\n' +
    '  <meta property="og:title" content="' + esc(opts.title) + '">\n' +
    '  <meta property="og:description" content="' + esc(opts.description) + '">\n' +
    '  <meta property="og:url" content="' + esc(opts.canonical) + '">\n' +
    '  <meta property="og:image" content="' + esc(opts.image) + '">\n' +
    '  <meta property="og:image:alt" content="' + esc(opts.imageAlt || "Chapada Diamantina") + '">\n' +
    '  <meta name="twitter:card" content="summary_large_image">\n\n' +
    '  <link rel="icon" href="' + opts.root + 'assets/img/favicon.png" type="image/png">\n' +
    '  <link rel="apple-touch-icon" href="' + opts.root + 'assets/img/logo-perfil.jpg">\n' +
    '  <link rel="preconnect" href="https://fonts.googleapis.com">\n' +
    '  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n' +
    '  <link href="https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;600;700&family=Fraunces:ital,opsz,wght@0,9..144,400..600;1,9..144,400..600&display=swap" rel="stylesheet">\n' +
    '  <link rel="stylesheet" href="' + opts.root + 'assets/css/style.css">\n\n' +
    '  <script type="application/ld+json">\n' + jsonld(opts.jsonld) + "\n  </script>\n" +
    "</head>\n"
  );
}

function header(root, active) {
  function current(key) {
    return active === key ? ' aria-current="page"' : "";
  }
  return (
    '<body>\n' +
    '  <a class="skip-link" href="#conteudo">Pular para o conteúdo</a>\n\n' +
    '  <header class="site-header" data-header>\n' +
    '    <div class="header-in">\n' +
    '      <a class="brand" href="' + root + 'index.html" aria-label="Chapada Diamantina Oficial - início">\n' +
    '        <img src="' + root + 'assets/img/logo-perfil.jpg" alt="" width="150" height="150">\n' +
    '        <span class="brand__text">\n' +
    '          <span class="brand__name">Chapada Diamantina Oficial</span>\n' +
    '          <span class="brand__sub">Agência oficial da Chapada</span>\n' +
    "        </span>\n" +
    "      </a>\n" +
    '      <nav class="site-nav" aria-label="Navegação principal">\n' +
    "        <ul>\n" +
    '          <li><a href="' + root + 'index.html"' + current("home") + ">Início</a></li>\n" +
    '          <li><a href="' + root + 'index.html#roteiros"' + current("routes") + ">Roteiros</a></li>\n" +
    '          <li><a href="' + root + 'roteiros/passeios-1-dia.html"' + current("trips") + ">Passeios de 1 dia</a></li>\n" +
    '          <li><a href="' + root + 'quem-e-wendell.html"' + current("wendell") + ">Wendell</a></li>\n" +
    '          <li><a href="' + root + 'encante-se.html"' + current("encante") + ">Encante-se</a></li>\n" +
    "        </ul>\n" +
    "      </nav>\n" +
    '      <div class="header-cta">\n' +
    '        <a class="btn btn--accent" href="https://wa.me/5577981284257?text=Ol%C3%A1%2C%20Wendell!%20Vim%20pelo%20site%20e%20quero%20agendar%20um%20roteiro." target="_blank" rel="noopener">\n' +
    '          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21"/><path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1"/></svg>\n' +
    "          Agendar\n" +
    "        </a>\n" +
    "      </div>\n" +
    '      <button class="nav-toggle" type="button" data-nav-toggle aria-expanded="false" aria-controls="site-menu" aria-label="Abrir menu">\n' +
    '        <svg class="nav-toggle__closed" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>\n' +
    '        <svg class="nav-toggle__open" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>\n' +
    "      </button>\n" +
    "    </div>\n" +
    '    <nav class="mobile-nav" id="site-menu" aria-label="Menu principal" hidden>\n' +
    "      <ul>\n" +
    '        <li><a href="' + root + 'index.html"' + current("home") + ">Início</a></li>\n" +
    '        <li><a href="' + root + 'index.html#roteiros">Roteiros em destaque</a></li>\n' +
    '        <li><a href="' + root + 'roteiros/passeios-1-dia.html"' + current("trips") + ">Passeios de 1 dia</a></li>\n" +
    '        <li><a href="' + root + 'quem-e-wendell.html"' + current("wendell") + ">Quem é Wendell</a></li>\n" +
    '        <li><a href="' + root + 'encante-se.html"' + current("encante") + ">Encante-se pela Chapada</a></li>\n" +
    "      </ul>\n" +
    "    </nav>\n" +
    "  </header>\n\n"
  );
}

function footer(root) {
  return (
    '  <footer class="site-footer">\n' +
    '    <div class="container footer-grid">\n' +
    "      <div>\n" +
    '        <a class="footer-brand" href="' + root + 'index.html">\n' +
    '          <img src="' + root + 'assets/img/logo-perfil.jpg" alt="" width="150" height="150" loading="lazy">\n' +
    "          <span><strong>Chapada Diamantina Oficial</strong><span>Agência oficial da Chapada</span></span>\n" +
    "        </a>\n" +
    '        <p style="margin-top: 1rem; max-width: 34ch;">Roteiros guiados pela Chapada Diamantina com o guia Wendell Junior: Lençóis, Mucugê e Ibicoara, Bahia.</p>\n' +
    "      </div>\n" +
    '      <nav class="footer-nav" aria-label="Links do rodapé">\n' +
    '        <a href="' + root + 'index.html">Início</a>\n' +
    '        <a href="' + root + 'index.html#roteiros">Roteiros</a>\n' +
    '        <a href="' + root + 'roteiros/passeios-1-dia.html">Passeios de 1 dia</a>\n' +
    '        <a href="' + root + 'quem-e-wendell.html">Quem é Wendell</a>\n' +
    '        <a href="' + root + 'encante-se.html">Encante-se</a>\n' +
    '        <a href="' + root + 'roteiros/chapada-completa.html">Chapada Completa</a>\n' +
    "      </nav>\n" +
    '      <div class="footer-contact">\n' +
    '        <p>WhatsApp<br><a href="https://wa.me/5577981284257" target="_blank" rel="noopener">(77) 98128-4257</a></p>\n' +
    '        <p>Instagram<br><a href="https://www.instagram.com/chapada_diamantina_oficial" target="_blank" rel="noopener">@chapada_diamantina_oficial</a></p>\n' +
    "      </div>\n" +
    "    </div>\n" +
    '    <div class="container footer-bottom">\n' +
    '      <span>© <span data-year>2026</span> Chapada Diamantina Oficial. Todos os direitos reservados.</span>\n' +
    "      <span>Feito com quem vive a Chapada.</span>\n" +
    "    </div>\n" +
    "  </footer>\n\n" +
    '  <a class="wa-float" href="https://wa.me/5577981284257?text=Ol%C3%A1%2C%20Wendell!%20Vim%20pelo%20site%20e%20quero%20informa%C3%A7%C3%B5es%20sobre%20os%20roteiros." target="_blank" rel="noopener" aria-label="Falar com o Wendell no WhatsApp">\n' +
    '    <svg width="27" height="27" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21"/><path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1"/></svg>\n' +
    "  </a>\n\n" +
    '  <div class="lightbox" id="lightbox" hidden role="dialog" aria-modal="true" aria-label="Foto ampliada">\n' +
    '    <span class="lightbox__count" data-lightbox-count></span>\n' +
    '    <button class="lightbox__close" type="button" data-overlay-close aria-label="Fechar foto">\n' +
    '      <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>\n' +
    "    </button>\n" +
    '    <button class="lightbox__nav lightbox__nav--prev" type="button" data-lightbox-prev aria-label="Foto anterior"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg></button>\n' +
    '    <figure class="lightbox__figure">\n' +
    '      <img data-lightbox-img alt="" width="1200" height="900" src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7">\n' +
    '      <figcaption class="lightbox__caption" data-lightbox-caption></figcaption>\n' +
    "    </figure>\n" +
    '    <button class="lightbox__nav lightbox__nav--next" type="button" data-lightbox-next aria-label="Próxima foto"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg></button>\n' +
    "  </div>\n\n" +
    '  <script src="' + root + 'assets/js/roteiros-data.js" defer></script>\n' +
    '  <script src="' + root + 'assets/js/main.js" defer></script>\n' +
    "</body>\n" +
    "</html>\n"
  );
}

function carousel(images, label, extraClass, opts) {
  opts = opts || {};
  var gallery = opts.gallery || "route";
  var slides = images.map(function (image, i) {
    var img =
      '<img src="../' + esc(image[0]) + '" alt="' + esc(image[1]) + '" width="1200" height="900" ' +
      (i ? 'loading="lazy" ' : 'fetchpriority="high" ') + 'decoding="async">';
    if (!opts.lightbox) {
      return '<div class="carousel__slide">' + img + "</div>";
    }
    var caption = image[2] || "";
    return (
      '<div class="carousel__slide">' +
        '<button class="carousel__zoom" type="button" data-lightbox-item data-gallery="' + esc(gallery) + '" data-full="../' + esc(image[0]) + '" data-caption="' + esc(caption) + '" aria-label="Ampliar foto' + (caption ? ": " + esc(caption) : "") + '">' +
          img +
          (caption ? '<span class="carousel__caption">' + esc(caption) + "</span>" : "") +
        "</button>" +
      "</div>"
    );
  }).join("");
  return (
    '<div class="carousel ' + (extraClass || "") + '" data-carousel role="group" aria-label="' + esc(label) + '" aria-roledescription="carrossel">' +
      '<div class="carousel__track" tabindex="0">' + slides + "</div>" +
      '<button class="carousel__nav carousel__nav--prev" type="button" data-carousel-prev aria-label="Foto anterior"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg></button>' +
      '<button class="carousel__nav carousel__nav--next" type="button" data-carousel-next aria-label="Próxima foto"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg></button>' +
      '<span class="carousel__count" data-carousel-count>1 / ' + images.length + "</span>" +
      '<div class="carousel__dots" data-carousel-dots></div>' +
    "</div>"
  );
}

function breadcrumb(items) {
  return (
    '<nav class="breadcrumb" aria-label="Você está aqui">' +
      '<a href="../index.html">' + I.back + " Início</a>" +
      '<span class="sep" aria-hidden="true">›</span>' +
      items.map(function (item, i) {
        var last = i === items.length - 1;
        return last
          ? '<span aria-current="page">' + esc(item.label) + "</span>"
          : '<a href="' + esc(item.href) + '">' + esc(item.label) + "</a>" + (i < items.length - 2 ? '<span class="sep" aria-hidden="true">›</span>' : "");
      }).join("") +
    "</nav>"
  );
}

function waLink(text) {
  return "https://wa.me/" + SITE.whatsapp + "?text=" + encodeURIComponent(text);
}

function goodToKnowIcon(type) {
  return I[type] || I.info;
}

/* ---------- roteiro page ---------- */
function routePage(route) {
  var canonical = BASE + "/" + route.file;
  var images = route.images;
  var ogImage = absSrc(images[0][0]);
  var product = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": route.title,
    "description": route.lead,
    "image": images.slice(0, 4).map(function (image) { return absSrc(image[0]); }),
    "url": canonical,
    "category": "Roteiro de turismo na Chapada Diamantina",
    "brand": { "@type": "Brand", "name": "Chapada Diamantina Oficial" },
    "offers": {
      "@type": "Offer",
      "priceCurrency": "BRL",
      "availability": "https://schema.org/InStock",
      "url": canonical,
      "seller": { "@type": "TravelAgency", "name": "Chapada Diamantina Oficial" }
    }
  };
  if (route.price != null) product.offers.price = String(route.price) + ".00";
  else product.offers.description = "Valor sob consulta no WhatsApp";

  var jsonldData = {
    "@context": "https://schema.org",
    "@graph": [
      product,
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Início", "item": BASE + "/" },
          { "@type": "ListItem", "position": 2, "name": "Roteiros", "item": BASE + "/#roteiros" },
          { "@type": "ListItem", "position": 3, "name": route.title, "item": canonical }
        ]
      }
    ]
  };

  var chips = (route.chips || []).map(function (chip) { return '<li class="chip">' + esc(chip) + "</li>"; }).join("");
  var facts = (route.facts || []).map(function (fact) {
    return "<div><dt>" + esc(fact[0]) + "</dt><dd>" + (isRitmoLabel(fact[0]) ? ritmoTag(route, fact[1]) : esc(fact[1])) + "</dd></div>";
  }).join("");

  var summary = "";
  if (route.summary) {
    summary =
      '<section class="summary-band" aria-labelledby="resumo-titulo">' +
        '<h2 id="resumo-titulo">' + esc(route.summary.title) + "</h2>" +
        "<ul>" + route.summary.items.map(function (item) {
          return "<li><strong>" + esc(item[0]) + "</strong>" + (isRitmoLabel(item[0]) ? ritmoTag(route, item[1]) : "<span>" + esc(item[1]) + "</span>") + "</li>";
        }).join("") + "</ul>" +
        (route.summary.note
          ? '<div class="route-note">' + I.info + "<p>" + esc(route.summary.note) + "</p></div>"
          : "") +
        (route.summary.closing ? '<p class="summary-band__closing">' + esc(route.summary.closing) + "</p>" : "") +
      "</section>";
  }

  var days = "";
  if (route.daysPlan && route.daysPlan.length) {
    days =
      '<section id="dia-a-dia" aria-labelledby="dias-titulo">' +
        '<h2 id="dias-titulo">O roteiro, dia a dia</h2>' +
        '<div class="day-list">' +
          route.daysPlan.map(function (day, i) {
            var body = "";
            if (Array.isArray(day[2])) {
              body = day[2].map(function (block) {
                if (Array.isArray(block)) {
                  return '<ul class="day-item__list">' + block.map(function (li) {
                    return "<li>" + esc(li) + "</li>";
                  }).join("") + "</ul>";
                }
                return "<p>" + esc(block) + "</p>";
              }).join("");
            } else if (day[2]) {
              body = "<p>" + esc(day[2]) + "</p>";
            }
            if (day[3]) {
              var dayPhotos = [[day[3], day[4] || ""]];
              if (Array.isArray(day[5])) {
                day[5].forEach(function (extra) {
                  if (extra && extra[0]) dayPhotos.push([extra[0], extra[1] || ""]);
                });
              }
              body +=
                '<div class="day-photos">' +
                dayPhotos.map(function (photo) {
                  var caption = photo[1] || "";
                  return (
                    '<button class="day-item__zoom" type="button" data-lightbox-item data-gallery="' + esc(route.slug) + '" data-full="../' + esc(photo[0]) + '" data-caption="' + esc(caption) + '" aria-label="Ampliar foto' + (caption ? ": " + esc(caption) : "") + '">' +
                      '<img src="../' + esc(photo[0]) + '" alt="' + esc((caption || "Paisagem da Chapada Diamantina") + " - " + day[1]) + '" width="1200" height="675" loading="lazy" decoding="async">' +
                      (caption ? '<span class="day-item__caption">' + esc(caption) + "</span>" : "") +
                    "</button>"
                  );
                }).join("") +
                "</div>";
            }
            if (!body) body = "<p>Dia livre para aproveitar a região no seu ritmo, com orientação da equipe.</p>";
            return (
              '<details class="day-item"' + (i === 0 ? " open" : "") + ">" +
                "<summary>" +
                  '<span class="day-item__num">' + esc(day[0]) + "</span>" +
                  '<span class="day-item__title">' + esc(day[1]) + "</span>" +
                  (day[4] ? '<span class="day-item__meta">' + esc(day[4]) + "</span>" : "") +
                  I.chevron +
                "</summary>" +
                '<div class="day-item__body">' + body + "</div>" +
              "</details>"
            );
          }).join("") +
        "</div>" +
      "</section>";
  }

  var includes = "";
  var includeItems = route.includes && route.includes.length
    ? route.includes
    : (route.cardIncludes && route.cardIncludes.length ? route.cardIncludes : null);
  if (includeItems && includeItems.length) {
    includes =
      '<section aria-labelledby="incluso-titulo">' +
        '<h2 id="incluso-titulo">' + esc(route.cardIncludes ? (route.cardIncludesTitle || "O que está no roteiro") : "O que está incluso") + "</h2>" +
        '<ul class="included-list">' +
          includeItems.map(function (item) { return "<li>" + I.check + "<span>" + esc(item) + "</span></li>"; }).join("") +
        "</ul>" +
      "</section>";
  }

  var extras = "";
  if (route.extras && route.extras.items && route.extras.items.length) {
    extras =
      '<section aria-labelledby="extras-titulo">' +
        '<h2 id="extras-titulo">' + esc(route.extras.title) + "</h2>" +
        '<ul class="extra-list">' +
          route.extras.items.map(function (item) { return "<li>" + I.check + "<span>" + esc(item) + "</span></li>"; }).join("") +
        "</ul>" +
      "</section>";
  }

  var know = "";
  var hasKnow = (route.goodToKnow && route.goodToKnow.length) || (route.bring && route.bring.length) || (route.notes && route.notes.length);
  if (hasKnow) {
    know =
      '<section aria-labelledby="saber-titulo">' +
        '<h2 id="saber-titulo">Bom saber</h2>';
    if (route.goodToKnow && route.goodToKnow.length) {
      know += '<div class="know-grid">' + route.goodToKnow.map(function (item) {
        return (
          '<div class="know-item">' +
            '<span class="know-item__icon" aria-hidden="true">' + goodToKnowIcon(item[2]) + "</span>" +
            "<div><h3>" + esc(item[0]) + "</h3><p>" + esc(item[1]) + "</p></div>" +
          "</div>"
        );
      }).join("") + "</div>";
    }
    if (route.bring && route.bring.length) {
      know +=
        '<div class="bring-block"><h3>O que levar</h3><ul class="bring-list">' +
          route.bring.map(function (item) { return "<li>" + esc(item) + "</li>"; }).join("") +
        "</ul></div>";
    }
    if (route.notes && route.notes.length) {
      know += route.notes.map(function (note) {
        return '<div class="route-note">' + I.info + "<p>" + esc(note) + "</p></div>";
      }).join("");
    }
    know += "</section>";
  }

  var faq = "";
  if (route.faq && route.faq.items && route.faq.items.length) {
    var faqItems = route.faq.items.map(function (item) {
      var answer = "";
      (item.paras || []).forEach(function (paragraph) {
        if (typeof paragraph === "string") {
          answer += "<p>" + esc(paragraph) + "</p>";
        } else {
          answer += "<p><strong>" + esc(paragraph.strong) + "</strong>" + esc(paragraph.text) + "</p>";
        }
      });
      if (item.list && item.list.length) {
        answer += "<ul>" + item.list.map(function (li) { return "<li>" + esc(li) + "</li>"; }).join("") + "</ul>";
      }
      if (item.after) answer += "<p>" + esc(item.after) + "</p>";
      return (
        "<details>" +
          "<summary>" + esc(item.q) + "</summary>" +
          '<div class="faq__answer">' + answer + "</div>" +
        "</details>"
      );
    }).join("");
    var faqClosing = "";
    if (route.faq.closing) {
      faqClosing =
        '<div class="faq-closing">' +
          "<h3>" + esc(route.faq.closing.title) + "</h3>" +
          route.faq.closing.paras.map(function (paragraph) { return "<p>" + esc(paragraph) + "</p>"; }).join("") +
        "</div>";
    }
    faq =
      '<section class="route-faq" id="duvidas" aria-labelledby="duvidas-titulo">' +
        '<h2 id="duvidas-titulo">' + esc(route.faq.title) + "</h2>" +
        '<p class="route-faq__intro">' + esc(route.faq.intro) + "</p>" +
        '<div class="faq">' + faqItems + "</div>" +
        faqClosing +
      "</section>";
  }

  var related = ROTEIROS.filter(function (item) { return item.slug !== route.slug; })
    .sort(function (a, b) {
      var aScore = a.bucket === route.bucket ? 0 : 1;
      var bScore = b.bucket === route.bucket ? 0 : 1;
      return aScore - bScore;
    })
    .slice(0, 3);
  var relatedCards = related.map(function (item) {
    return (
      '<a class="related-card" href="' + esc(item.slug) + '.html">' +
        '<img src="../' + esc(item.cover) + '" alt="' + esc(item.coverAlt) + '" width="600" height="600" loading="lazy" decoding="async">' +
        "<span><strong>" + esc(item.title) + "</strong><span>" + esc(item.daysLabel) + "</span><em>" + esc(item.priceLabel) + "</em></span>" +
      "</a>"
    );
  }).join("");

  var priceDetail = route.priceDetail != null ? route.priceDetail : (route.price != null ? "valor do roteiro" : "no WhatsApp");
  var booking =
    '<aside class="route-aside" aria-label="Reservar este roteiro">' +
      '<div class="booking">' +
        '<p class="booking__eyebrow">Investimento</p>' +
        '<div class="booking__prices">' +
          '<p class="booking__price"><strong>' + esc(route.priceLabel) + "</strong>" + (priceDetail ? "<span>" + esc(priceDetail) + "</span>" : "") + "</p>" +
          (route.priceAlt ? '<p class="booking__price-or">ou</p><p class="booking__price"><strong>' + esc(route.priceAltLabel) + "</strong>" + (route.priceAltDetail ? "<span>" + esc(route.priceAltDetail) + "</span>" : "") + "</p>" : "") +
        "</div>" +
        "<p>" + esc(route.priceNote) + "</p>" +
        '<a class="btn btn--accent btn--block" href="' + esc(waLink(route.waText)) + '" target="_blank" rel="noopener">' + I.wa + " Quero esse roteiro</a>" +
        '<p class="booking__note">Dividimos no cartão</p>' +
        (facts ? '<div class="booking__facts"><dl>' + facts + "</dl></div>" : "") +
      "</div>" +
    "</aside>";

  var html =
    head({
      root: "../",
      title: route.title + " | " + route.duration + " | Chapada Diamantina Oficial",
      description: meta(route.lead, 158),
      canonical: canonical,
      image: ogImage,
      imageAlt: route.coverAlt,
      type: "article",
      jsonld: jsonldData
    }) +
    header("../", "") +
    "  <main id=\"conteudo\">\n" +
    '    <div class="route-hero">\n' +
    '      <div class="container">\n' +
    breadcrumb([
      { label: "Roteiros", href: "../index.html#roteiros" },
      { label: route.title }
    ]) +
    '        <div class="route-hero__inner">\n' +
    "          <div>\n" +
    '            <p class="eyebrow">Roteiro · ' + esc(route.daysLabel) + "</p>\n" +
    "            <h1>" + esc(route.name) + "<span>" + esc(route.daysLabel) + "</span></h1>\n" +
    '            <p class="route-hero__lead">' + esc(route.lead) + "</p>\n" +
    (route.quote ? '<p class="route-hero__quote">' + esc(route.quote) + "</p>\n" : "") +
    (chips ? '<ul class="chips" aria-label="Destaques do roteiro">' + chips + "</ul>\n" : "") +
    '            <div class="route-hero__actions">\n' +
    '              <a class="btn btn--accent" href="' + esc(waLink(route.waText)) + '" target="_blank" rel="noopener">' + I.wa + " Quero esse roteiro</a>\n" +
    '              <a class="btn btn--light" href="#dia-a-dia">Ver o dia a dia</a>\n' +
    "            </div>\n" +
    "          </div>\n" +
    "          <div>" + carousel(images, "Fotos do roteiro " + route.title, "route-media", { lightbox: true, gallery: route.slug }) + "</div>\n" +
    "        </div>\n" +
    "      </div>\n" +
    "    </div>\n\n" +
    '    <div class="container route-layout">\n' +
    '      <div class="route-main">\n' +
    (summary ? "        " + summary + "\n" : "") +
    (days ? "        " + days + "\n" : "") +
    (includes ? "        " + includes + "\n" : "") +
    (extras ? "        " + extras + "\n" : "") +
    (know ? "        " + know + "\n" : "") +
    (faq ? "        " + faq + "\n" : "") +
    '        <section aria-labelledby="cta-roteiro-titulo">\n' +
    '          <div class="route-cta">\n' +
    '            <div><h2 id="cta-roteiro-titulo">Quer viver esse roteiro?</h2><p>Chama o Wendell no WhatsApp, conta a sua data e ele confirma disponibilidade, valores e o que está incluso.</p></div>\n' +
    '            <a class="btn btn--accent" href="' + esc(waLink(route.waText)) + '" target="_blank" rel="noopener">' + I.wa + " Chamar no WhatsApp</a>\n" +
    "          </div>\n" +
    "        </section>\n" +
    '        <section aria-labelledby="relacionados-titulo">\n' +
    '          <h2 id="relacionados-titulo">Outros roteiros que combinam</h2>\n' +
    '          <div class="related-grid">' + relatedCards + "</div>\n" +
    "        </section>\n" +
    "      </div>\n" +
    "      " + booking + "\n" +
    "    </div>\n" +
    "  </main>\n\n" +
    footer("../");

  fs.writeFileSync(path.join(OUT, route.slug + ".html"), html, "utf8");
  return route.slug;
}

/* ---------- passeios de 1 dia ---------- */
function passeioPage() {
  var canonical = BASE + "/roteiros/passeios-1-dia.html";
  var covers = PASSEIOS.map(function (trip) { return [trip.fotos[0][0], trip.fotos[0][1]]; });
  var jsonldData = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": "Passeios de 1 dia na Chapada Diamantina",
    "url": canonical,
    "itemListElement": PASSEIOS.map(function (trip, i) {
      return {
        "@type": "ListItem",
        "position": i + 1,
        "item": {
          "@type": "Product",
          "name": trip.nome,
          "description": trip.desc || trip.curto,
          "image": absSrc(trip.fotos[0][0]),
          "url": canonical + "#" + trip.slug,
          "offers": {
            "@type": "Offer",
            "priceCurrency": "BRL",
            "price": trip.preco.replace(/[^\d]/g, "") + ".00",
            "availability": "https://schema.org/InStock",
            "url": canonical + "#" + trip.slug
          }
        }
      };
    })
  };

  var index = PASSEIOS.map(function (trip) {
    return '<a href="#' + esc(trip.slug) + '">' + esc(trip.nome) + " · " + esc(trip.preco) + "</a>";
  }).join("");

  var cards = PASSEIOS.map(function (trip) {
    var desc = trip.desc || trip.curto;
    var includes = trip.incluso && trip.incluso.length
      ? '<div class="trip-block"><h3>O que está incluso</h3><ul>' +
        trip.incluso.map(function (item) { return "<li>" + I.check + "<span>" + esc(item) + "</span></li>"; }).join("") +
        "</ul></div>"
      : "";
    var bring = trip.levar && trip.levar.length
      ? '<div class="trip-block"><h3>O que levar</h3><ul>' +
        trip.levar.map(function (item) { return "<li>" + I.check + "<span>" + esc(item) + "</span></li>"; }).join("") +
        "</ul></div>"
      : "";
    return (
      '<article class="trip-card" id="' + esc(trip.slug) + '">' +
        '<div class="trip-card__media">' + carousel(trip.fotos, "Fotos do passeio " + trip.nome, "") + "</div>" +
        "<div>" +
          "<h2>" + esc(trip.nome) + "</h2>" +
          '<div class="trip-card__price"><strong>' + esc(trip.preco) + "</strong>" + (trip.detalhe ? "<span>" + esc(trip.detalhe) + "</span>" : "") + "</div>" +
          '<p class="trip-card__desc">' + esc(desc) + "</p>" +
          (trip.duracao ? '<p class="modal__meta">' + I.info + " " + esc(trip.duracao) + "</p>" : "") +
          includes + bring +
          '<div class="trip-card__cta">' +
            '<a class="btn btn--accent" href="' + esc(waLink("Olá, Wendell! Quero saber mais sobre o passeio " + trip.nome + " (" + trip.preco + ").")) + '" target="_blank" rel="noopener">' + I.wa + " Quero esse passeio</a>" +
            '<a class="btn btn--ghost" href="#topo">Voltar ao topo</a>' +
          "</div>" +
        "</div>" +
      "</article>"
    );
  }).join("");

  var html =
    head({
      root: "../",
      title: "Passeios de 1 dia na Chapada Diamantina | Buracão, Fumacinha e mais",
      description: "Passeios de 1 dia com guia nativo: Buracão, Fumacinha, Poço Azul e Encantado, Pratinha e Pai Inácio, Herculano e Licuri. Valores e detalhes.",
      canonical: canonical,
      image: absSrc("assets/img/fumacinha-capa.webp"),
      imageAlt: "Cachoeira da Fumacinha entre os paredões do cânion",
      type: "article",
      jsonld: jsonldData
    }) +
    header("../", "trips") +
    '  <main id="conteudo">\n' +
    '    <div class="route-hero" id="topo">\n' +
    '      <div class="container">\n' +
    breadcrumb([{ label: "Passeios de 1 dia" }]) +
    '        <div class="route-hero__inner">\n' +
    "          <div>\n" +
    '            <p class="eyebrow">Tem um dia livre?</p>\n' +
    "            <h1>Passeios de 1 dia<span>Na Chapada Diamantina</span></h1>\n" +
    '            <p class="route-hero__lead">Escolha um passeio e fale direto com o Wendell. Todos os passeios dividem no cartão, e os valores e a disponibilidade são confirmados no WhatsApp.</p>\n' +
    '            <div class="route-hero__actions">\n' +
    '              <a class="btn btn--accent" href="' + esc(waLink("Olá, Wendell! Quero saber mais sobre os passeios de 1 dia na Chapada.")) + '" target="_blank" rel="noopener">' + I.wa + " Falar com o Wendell</a>\n" +
    '              <a class="btn btn--light" href="#passeios">Ver os passeios</a>\n' +
    "            </div>\n" +
    "          </div>\n" +
    "          <div>" + carousel(covers, "Passeios de 1 dia na Chapada Diamantina", "route-media") + "</div>\n" +
    "        </div>\n" +
    "      </div>\n" +
    "    </div>\n\n" +
    '    <div class="container section">\n' +
    '      <div class="section-head"><p class="eyebrow">Escolha o seu dia</p><h2 id="passeios">Os passeios disponíveis</h2><p>Cada passeio tem fotos, duração, o que está incluso e o que levar. Toque para ir direto ao detalhe.</p></div>\n' +
    '      <nav class="trip-index" aria-label="Ir para um passeio">' + index + "</nav>\n" +
    "    </div>\n" +
    '    <div class="container">' + cards + "</div>\n" +
    '    <div class="container section">\n' +
    '      <div class="route-cta">\n' +
    '        <div><h2>Quer combinar mais de um passeio?</h2><p>Conte quantos dias você tem na Chapada e o Wendell monta a sequência certa, com transporte e hospedagem.</p></div>\n' +
    '        <a class="btn btn--accent" href="' + esc(waLink("Olá, Wendell! Quero montar um roteiro com passeios de 1 dia na Chapada.")) + '" target="_blank" rel="noopener">' + I.wa + " Montar meu roteiro</a>\n" +
    "      </div>\n" +
    "    </div>\n" +
    "  </main>\n\n" +
    footer("../");

  fs.writeFileSync(path.join(OUT, "passeios-1-dia.html"), html, "utf8");
}

ROTEIROS.forEach(routePage);
passeioPage();
console.log("Gerados " + (ROTEIROS.length + 1) + " arquivos em roteiros/.");
