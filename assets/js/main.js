/* ==========================================================================
   Chapada Diamantina Oficial - interações
   Vanilla JS, sem dependências. Carrosséis, filtro, modal de passeio,
   lightbox, avaliações expansíveis, menu mobile e foco acessível.
   ========================================================================== */
(function () {
  "use strict";

  var docEl = document.documentElement;
  docEl.classList.remove("no-js");
  docEl.classList.add("js");

  var ROOT = docEl.getAttribute("data-root") || "";
  var CH = window.CHAPADA || {};
  var SITE = CH.site || {};
  var REDUCE = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var WA_BASE = "https://wa.me/" + (SITE.whatsapp || "5577981284257");

  /* ---------- helpers ---------- */
  function pad(path) {
    if (!path) return "";
    if (/^(https?:)?\/\//.test(path) || path.charAt(0) === "#" || path.indexOf("mailto:") === 0) return path;
    return ROOT + path.replace(/^\/+/, "");
  }
  function wa(text) {
    return WA_BASE + "?text=" + encodeURIComponent(text || "Olá, Wendell! Vim pelo site e quero saber mais sobre os roteiros da Chapada.");
  }
  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }
  function money(value) {
    return value == null ? "" : String(value);
  }
  function ritmoClass(route) {
    var level = route && route.levels && route.levels[0] ? route.levels[0] : "moderado";
    return "ritmo-" + level;
  }
  function ritmoTag(route, text) {
    if (!text) return "";
    return '<span class="tag-ritmo ' + esc(ritmoClass(route)) + '">' + ICON.hiker + esc(text) + "</span>";
  }
  function shortLevel(route) {
    var single = /^(Leve|Moderado|Avançado|Difícil)$/i;
    var chip = route && route.levelChip ? route.levelChip.trim() : "";
    if (single.test(chip)) return chip;
    var text = route && route.levelText ? route.levelText.trim() : "";
    if (single.test(text)) return text;
    var map = { leve: "Leve", moderado: "Moderado", avancado: "Avançado" };
    return map[route && route.levels && route.levels[0]] || text;
  }

  var ICON = {
    back: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 18l-6-6 6-6"/></svg>',
    chevron: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',
    check: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',
    close: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>',
    hiker: '<svg class="ritmo-ico" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="13.4" cy="4" r="1.9"/><rect x="6.2" y="7" width="3.8" height="7.4" rx="1.8"/><path d="M12.5 6.5 11.1 11.6"/><path d="M12.3 8.3 16.7 11.2"/><path d="M17.1 9.3 18.1 20.3"/><path d="M11.1 11.6 13.9 14.9 14.7 19.9"/><path d="M11.1 11.6 8.5 14.8 6.7 19.5"/></svg>',
    whatsapp: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21"/><path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1"/></svg>'
  };

  /* ---------- foco e overlays ---------- */
  function focusable(container) {
    if (!container) return [];
    var nodes = container.querySelectorAll(
      'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
    );
    return Array.prototype.slice.call(nodes).filter(function (node) {
      if (node.hidden || node.closest("[hidden]")) return false;
      var style = window.getComputedStyle ? window.getComputedStyle(node) : null;
      if (style && (style.display === "none" || style.visibility === "hidden")) return false;
      return !!(node.offsetWidth || node.offsetHeight || node.getClientRects().length);
    });
  }

  function trapTab(event, container) {
    if (event.key !== "Tab") return;
    var items = focusable(container);
    if (!items.length) return;
    var first = items[0];
    var last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    } else if (!container.contains(document.activeElement)) {
      event.preventDefault();
      first.focus();
    }
  }

  var openLayers = [];

  function lockBody() {
    document.body.classList.add("is-locked");
  }
  function unlockBody() {
    if (!document.querySelector(".overlay:not([hidden]), .lightbox:not([hidden])")) {
      document.body.classList.remove("is-locked");
    }
  }

  function openLayer(layer, trigger) {
    if (!layer) return;
    layer._returnFocus = trigger || document.activeElement;
    layer.hidden = false;
    if (openLayers.indexOf(layer) === -1) openLayers.push(layer);
    lockBody();
    var target = layer.querySelector("[data-autofocus]") || focusable(layer)[0] || layer;
    window.setTimeout(function () {
      try { target.focus({ preventScroll: true }); } catch (err) { target.focus(); }
    }, 30);
  }

  function closeLayer(layer) {
    if (!layer || layer.hidden) return;
    layer.hidden = true;
    openLayers = openLayers.filter(function (item) { return item !== layer; });
    unlockBody();
    var back = layer._returnFocus;
    if (back && document.documentElement.contains(back)) {
      try { back.focus({ preventScroll: true }); } catch (err) { back.focus(); }
    }
  }

  document.addEventListener("keydown", function (event) {
    var layer = openLayers[openLayers.length - 1];
    if (!layer || layer.hidden) return;
    if (event.key === "Escape") {
      event.preventDefault();
      closeLayer(layer);
      return;
    }
    trapTab(event, layer);
  });

  /* ---------- cabeçalho e menu mobile ---------- */
  function initHeader() {
    var header = document.querySelector("[data-header]");
    if (header) {
      var onScroll = function () {
        header.classList.toggle("is-scrolled", window.scrollY > 8);
      };
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
    }

    var toggle = document.querySelector("[data-nav-toggle]");
    var panel = document.getElementById("site-menu");
    if (!toggle || !panel) return;

    function setMenu(open) {
      toggle.setAttribute("aria-expanded", String(open));
      panel.hidden = !open;
    }
    setMenu(false);

    toggle.addEventListener("click", function () {
      setMenu(toggle.getAttribute("aria-expanded") !== "true");
    });
    panel.addEventListener("click", function (event) {
      if (event.target.closest("a")) setMenu(false);
    });
    document.addEventListener("click", function (event) {
      if (panel.hidden) return;
      if (!panel.contains(event.target) && !toggle.contains(event.target)) setMenu(false);
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && !panel.hidden) {
        setMenu(false);
        toggle.focus();
      }
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth >= 896 && !panel.hidden) setMenu(false);
    });
  }

  /* ---------- carrosséis ---------- */
  function carouselMarkup(images, label, extraClass, gallery) {
    if (!images || !images.length) return "";
    var slides = images.map(function (image, index) {
      var img =
        '<img src="' + esc(pad(image[0])) + '" alt="' + esc(image[1]) + '" width="1200" height="900" loading="lazy" decoding="async">';
      if (gallery) {
        var caption = image[2] || image[1] || "";
        return (
          '<div class="carousel__slide">' +
            '<button class="carousel__zoom" type="button" data-lightbox-item data-gallery="' + esc(gallery) + '" data-full="' + esc(pad(image[0])) + '" data-caption="' + esc(caption) + '" aria-label="Ampliar foto: ' + esc(caption) + '">' +
              img +
              '<span class="carousel__caption">' + esc(caption) + "</span>" +
            "</button>" +
          "</div>"
        );
      }
      return '<div class="carousel__slide">' + img + "</div>";
    }).join("");
    return (
      '<div class="carousel ' + (extraClass || "") + '" data-carousel role="group" aria-label="' + esc(label || "Fotos") + '" aria-roledescription="carrossel">' +
        '<div class="carousel__track" tabindex="0">' + slides + "</div>" +
        '<button class="carousel__nav carousel__nav--prev" type="button" data-carousel-prev aria-label="Foto anterior">' +
          '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>' +
        "</button>" +
        '<button class="carousel__nav carousel__nav--next" type="button" data-carousel-next aria-label="Próxima foto">' +
          '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>' +
        "</button>" +
        '<span class="carousel__count" data-carousel-count aria-live="off">1 / ' + images.length + "</span>" +
        '<div class="carousel__dots" data-carousel-dots></div>' +
      "</div>"
    );
  }

  function initCarousel(carousel) {
    if (!carousel || carousel.getAttribute("data-ready") === "true") return;
    var track = carousel.querySelector(".carousel__track");
    if (!track) return;
    var slides = Array.prototype.slice.call(track.querySelectorAll(".carousel__slide"));
    var prev = carousel.querySelector("[data-carousel-prev]");
    var next = carousel.querySelector("[data-carousel-next]");
    var dots = carousel.querySelector("[data-carousel-dots]");
    var count = carousel.querySelector("[data-carousel-count]");
    if (!slides.length) return;
    carousel.setAttribute("data-ready", "true");

    if (slides.length < 2) {
      if (prev) prev.hidden = true;
      if (next) next.hidden = true;
      if (count) count.hidden = true;
      return;
    }

    var index = 0;
    var frame = 0;

    function goTo(i) {
      i = Math.max(0, Math.min(slides.length - 1, i));
      var delta = slides[i].getBoundingClientRect().left - track.getBoundingClientRect().left;
      if (REDUCE) {
        track.scrollLeft += delta;
      } else {
        track.scrollTo({ left: track.scrollLeft + delta, behavior: "smooth" });
      }
    }

    function sync() {
      frame = 0;
      var trackLeft = track.getBoundingClientRect().left;
      var best = 0;
      var bestDistance = Infinity;
      slides.forEach(function (slide, i) {
        var distance = Math.abs(slide.getBoundingClientRect().left - trackLeft);
        if (distance < bestDistance) {
          bestDistance = distance;
          best = i;
        }
      });
      index = best;
      if (count) count.textContent = (index + 1) + " / " + slides.length;
      if (prev) prev.disabled = index === 0;
      if (next) next.disabled = index === slides.length - 1;
      if (dots) {
        Array.prototype.forEach.call(dots.children, function (dot, i) {
          if (i === index) dot.setAttribute("aria-current", "true");
          else dot.removeAttribute("aria-current");
        });
        var activeDot = dots.children[index];
        if (activeDot && dots.scrollWidth > dots.clientWidth) {
          var dotLeft = activeDot.getBoundingClientRect().left - dots.getBoundingClientRect().left + dots.scrollLeft;
          var dotTarget = dotLeft - (dots.clientWidth - activeDot.offsetWidth) / 2;
          dots.scrollTo({ left: dotTarget, behavior: REDUCE ? "auto" : "smooth" });
        }
      }
    }

    function requestSync() {
      if (frame) return;
      frame = window.requestAnimationFrame(sync);
    }

    if (dots) {
      slides.forEach(function (_, i) {
        var dot = document.createElement("button");
        dot.type = "button";
        dot.className = "carousel__dot";
        dot.setAttribute("aria-label", "Ir para a foto " + (i + 1));
        dot.addEventListener("click", function () { goTo(i); });
        dots.appendChild(dot);
      });
    }

    if (prev) prev.addEventListener("click", function () { goTo(index - 1); });
    if (next) next.addEventListener("click", function () { goTo(index + 1); });

    var auto = carousel.hasAttribute("data-carousel-auto") && !REDUCE;
    var autoTimer = 0;
    var autoPaused = false;
    var autoResume = 0;

    function stopAuto() {
      if (autoTimer) {
        window.clearInterval(autoTimer);
        autoTimer = 0;
      }
    }
    function startAuto() {
      if (!auto || autoPaused || document.hidden || document.body.classList.contains("is-locked")) return;
      stopAuto();
      autoTimer = window.setInterval(function () {
        goTo(index >= slides.length - 1 ? 0 : index + 1);
      }, 6500);
    }
    function pauseAuto() {
      autoPaused = true;
      stopAuto();
    }
    function resumeAuto() {
      autoPaused = false;
      startAuto();
    }
    function scheduleResume() {
      if (autoResume) window.clearTimeout(autoResume);
      autoResume = window.setTimeout(function () {
        autoResume = 0;
        resumeAuto();
      }, 9000);
    }

    if (auto) {
      startAuto();
      carousel.addEventListener("mouseenter", pauseAuto);
      carousel.addEventListener("mouseleave", resumeAuto);
      carousel.addEventListener("focusin", pauseAuto);
      carousel.addEventListener("focusout", function (event) {
        if (!carousel.contains(event.relatedTarget)) resumeAuto();
      });
      carousel.addEventListener("click", scheduleResume);
      track.addEventListener("pointerdown", pauseAuto);
      track.addEventListener("pointerup", scheduleResume);
      track.addEventListener("pointercancel", scheduleResume);
      track.addEventListener("touchstart", pauseAuto, { passive: true });
      track.addEventListener("touchend", scheduleResume);
      document.addEventListener("visibilitychange", function () {
        if (document.hidden) pauseAuto();
        else resumeAuto();
      });
    }

    track.addEventListener("scroll", requestSync, { passive: true });
    track.addEventListener("keydown", function (event) {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        goTo(index - 1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        goTo(index + 1);
      }
    });
    window.addEventListener("resize", requestSync);
    track.addEventListener("load", requestSync, true);
    sync();
  }

  function initCarousels(scope) {
    var list = (scope || document).querySelectorAll("[data-carousel]");
    Array.prototype.forEach.call(list, initCarousel);
  }

  /* ---------- cards de roteiro na home ---------- */
  function routeCard(route) {
    var includes = ((route.cardIncludes && route.cardIncludes.length) ? route.cardIncludes : ((route.includes && route.includes.length) ? route.includes : ((route.extras && route.extras.items) || []))).slice(0, 5);
    var includesTitle = route.cardIncludes ? (route.cardIncludesTitle || "O que está no roteiro") : "O que está incluso";
    var meta = [route.duration, route.levelChip || route.levelText].filter(Boolean).join(" · ");
    var chips = (route.chips || []).slice(0, 3).map(function (chip) {
      return '<li class="chip">' + esc(chip) + "</li>";
    }).join("");
    var includeItems = includes.map(function (item) {
      return "<li>" + ICON.check + "<span>" + esc(item) + "</span></li>";
    }).join("");

    return (
      '<article class="route-card reveal" data-days="' + esc(route.bucket) + '" data-levels="' + esc((route.levels || []).join(" ")) + '">' +
        '<div class="route-card__media">' +
          carouselMarkup(route.images.slice(0, 6), "Fotos do roteiro " + route.name, "carousel--light", route.slug) +
          '<span class="route-card__badge">' + esc(route.daysLabel) + "</span>" +
        "</div>" +
        '<div class="route-card__body">' +
          '<p class="route-card__meta"><span>' + esc(route.duration) + '</span><span class="dot" aria-hidden="true"></span>' + ritmoTag(route, shortLevel(route)) + "</p>" +
          "<h3><a href=\"" + esc(pad(route.file)) + "\">" + esc(route.title) + "</a></h3>" +
          '<ul class="chips" aria-label="Destaques do roteiro">' + chips + "</ul>" +
          '<div class="route-card__prices' + (route.priceConsult ? " route-card__prices--consult" : "") + '">' +
            '<div class="route-card__price">' +
              "<strong>" + esc(route.priceLabel) + "</strong>" +
              (route.priceDetail ? "<span>" + esc(route.priceDetail) + "</span>" : "") +
            "</div>" +
            (route.priceAlt
              ? '<p class="route-card__price-or">ou</p>' +
                '<div class="route-card__price">' +
                  "<strong>" + esc(route.priceAltLabel) + "</strong>" +
                  (route.priceAltDetail ? "<span>" + esc(route.priceAltDetail) + "</span>" : "") +
                "</div>"
              : "") +
          "</div>" +
          (includes.length
            ? '<div class="includes-mini"><h4>' + esc(includesTitle) + "</h4><ul>" + includeItems + "</ul></div>"
            : "") +
          '<a class="btn btn--accent btn--block" href="' + esc(pad(route.file)) + '">Ver roteiro completo' + "</a>" +
        "</div>" +
      "</article>"
    );
  }

  function dayTripCard(trip) {
    var href = esc(pad("roteiros/passeios-1-dia.html")) + "#" + esc(trip.slug);
    return (
      '<article class="route-card route-card--day reveal" data-days="1" data-only-days="1" data-levels="" hidden>' +
        '<div class="route-card__media">' +
          carouselMarkup((trip.fotos || []).slice(0, 6), "Fotos do passeio " + trip.nome, "carousel--light", "passeio-" + trip.slug) +
          '<span class="route-card__badge">1 dia</span>' +
        "</div>" +
        '<div class="route-card__body">' +
          '<p class="route-card__meta"><span>1 dia</span><span class="dot" aria-hidden="true"></span><span>Passeio de 1 dia</span></p>' +
          '<h3><a href="' + href + '">' + esc(trip.nome) + "</a></h3>" +
          '<ul class="chips" aria-label="Resumo do passeio"><li class="chip">' + esc(trip.curto || "") + "</li></ul>" +
          '<div class="route-card__price"><strong>' + esc(trip.preco) + "</strong>" +
            (trip.detalhe ? "<span>" + esc(trip.detalhe) + "</span>" : "") +
          "</div>" +
          '<a class="btn btn--accent btn--block" href="' + href + '">Ver passeio completo' + "</a>" +
        "</div>" +
      "</article>"
    );
  }

  function initRoutes() {
    var grid = document.querySelector("[data-routes-grid]");
    if (!grid) return;
    var routes = CH.roteiros || [];
    var dayTrips = CH.passeios || [];
    grid.innerHTML = routes.map(routeCard).join("") + dayTrips.map(dayTripCard).join("");

    var days = document.querySelector("[data-filter-days]");
    var level = document.querySelector("[data-filter-level]");
    var count = document.querySelector("[data-filter-count]");
    var clear = document.querySelector("[data-filter-clear]");
    var empty = document.querySelector("[data-filter-empty]");
    var cards = Array.prototype.slice.call(grid.querySelectorAll(".route-card"));

    function apply() {
      var dayValue = days ? days.value : "";
      var levelValue = level ? level.value : "";
      var shown = 0;
      cards.forEach(function (card) {
        var levels = (card.getAttribute("data-levels") || "").split(/\s+/);
        var onlyDays = card.getAttribute("data-only-days");
        var matchesDays = onlyDays
          ? dayValue === onlyDays
          : (!dayValue || card.getAttribute("data-days") === dayValue);
        var matchesLevel = !levelValue || levels.indexOf(levelValue) !== -1;
        var visible = matchesDays && matchesLevel;
        card.hidden = !visible;
        if (visible) {
          shown += 1;
          initCarousels(card);
        }
      });
      if (count) {
        count.textContent = shown + (shown === 1 ? " roteiro encontrado" : " roteiros encontrados");
      }
      if (clear) clear.hidden = !dayValue && !levelValue;
      if (empty) empty.hidden = shown !== 0;
    }

    if (days) days.addEventListener("change", apply);
    if (level) level.addEventListener("change", apply);
    if (clear) {
      clear.addEventListener("click", function () {
        if (days) days.value = "";
        if (level) level.value = "";
        apply();
        if (days) days.focus();
      });
    }
    apply();
  }

  /* ---------- modal dos passeios de 1 dia ---------- */
  function initTrips() {
    var modal = document.getElementById("trip-modal");
    if (!modal) return;
    var title = modal.querySelector("[data-trip-title]");
    var media = modal.querySelector("[data-trip-media]");
    var price = modal.querySelector("[data-trip-price]");
    var desc = modal.querySelector("[data-trip-desc]");
    var duration = modal.querySelector("[data-trip-duration]");
    var includes = modal.querySelector("[data-trip-includes]");
    var includesList = modal.querySelector("[data-trip-includes-list]");
    var bring = modal.querySelector("[data-trip-bring]");
    var bringList = modal.querySelector("[data-trip-bring-list]");
    var cta = modal.querySelector("[data-trip-cta]");
    var trips = CH.passeios || [];

    function openTrip(slug, trigger) {
      var trip = null;
      trips.forEach(function (item) { if (item.slug === slug) trip = item; });
      if (!trip) return;

      if (title) title.textContent = trip.nome;
      if (price) {
        price.innerHTML = "<strong>" + esc(trip.preco) + "</strong>" +
          (trip.detalhe ? "<span>" + esc(trip.detalhe) + "</span>" : "");
      }
      if (desc) desc.textContent = trip.desc || trip.curto || "";
      if (duration) {
        duration.textContent = trip.duracao || "";
        duration.hidden = !trip.duracao;
      }
      if (media) {
        media.innerHTML = carouselMarkup(trip.fotos || [], "Fotos do passeio " + trip.nome, "carousel--light");
        initCarousel(media.querySelector("[data-carousel]"));
      }
      if (includes && includesList) {
        var hasIncludes = trip.incluso && trip.incluso.length;
        includes.hidden = !hasIncludes;
        includesList.innerHTML = hasIncludes
          ? trip.incluso.map(function (item) { return "<li>" + ICON.check + "<span>" + esc(item) + "</span></li>"; }).join("")
          : "";
      }
      if (bring && bringList) {
        var hasBring = trip.levar && trip.levar.length;
        bring.hidden = !hasBring;
        bringList.innerHTML = hasBring
          ? trip.levar.map(function (item) { return "<li>" + ICON.check + "<span>" + esc(item) + "</span></li>"; }).join("")
          : "";
      }
      if (cta) {
        cta.href = wa("Olá, Wendell! Quero saber mais sobre o passeio " + trip.nome + " (" + trip.preco + ").");
      }
      openLayer(modal, trigger);
    }

    Array.prototype.forEach.call(document.querySelectorAll("[data-trip]"), function (button) {
      button.addEventListener("click", function () {
        openTrip(button.getAttribute("data-trip"), button);
      });
    });

    Array.prototype.forEach.call(modal.querySelectorAll("[data-overlay-close]"), function (button) {
      button.addEventListener("click", function () { closeLayer(modal); });
    });
    modal.addEventListener("click", function (event) {
      if (event.target === modal) closeLayer(modal);
    });
  }

  /* ---------- lightbox ---------- */
  function initLightbox() {
    var box = document.getElementById("lightbox");
    var triggers = Array.prototype.slice.call(document.querySelectorAll("[data-lightbox-item]"));
    if (!box || !triggers.length) return;
    var image = box.querySelector("[data-lightbox-img]");
    var caption = box.querySelector("[data-lightbox-caption]");
    var counter = box.querySelector("[data-lightbox-count]");
    var prev = box.querySelector("[data-lightbox-prev]");
    var next = box.querySelector("[data-lightbox-next]");
    var group = [];
    var index = 0;

    function show(i) {
      if (!group.length) return;
      index = (i + group.length) % group.length;
      var trigger = group[index];
      var full = trigger.getAttribute("data-full");
      var text = trigger.getAttribute("data-caption") || "";
      if (image) {
        image.src = full;
        image.alt = text;
      }
      if (caption) caption.textContent = text;
      if (counter) counter.textContent = (index + 1) + " / " + group.length;
    }

    function open(trigger) {
      var gallery = trigger.getAttribute("data-gallery") || "default";
      group = triggers.filter(function (item) {
        return (item.getAttribute("data-gallery") || "default") === gallery;
      });
      index = group.indexOf(trigger);
      show(index < 0 ? 0 : index);
      openLayer(box, trigger);
    }

    triggers.forEach(function (trigger) {
      trigger.addEventListener("click", function () { open(trigger); });
    });
    if (prev) prev.addEventListener("click", function () { show(index - 1); });
    if (next) next.addEventListener("click", function () { show(index + 1); });
    Array.prototype.forEach.call(box.querySelectorAll("[data-overlay-close]"), function (button) {
      button.addEventListener("click", function () { closeLayer(box); });
    });
    box.addEventListener("click", function (event) {
      if (event.target === box) closeLayer(box);
    });
    document.addEventListener("keydown", function (event) {
      if (box.hidden) return;
      if (event.key === "ArrowLeft") { event.preventDefault(); show(index - 1); }
      if (event.key === "ArrowRight") { event.preventDefault(); show(index + 1); }
    });
  }

  /* ---------- avaliações: ler mais ---------- */
  function initReviews() {
    Array.prototype.forEach.call(document.querySelectorAll(".review__text"), function (text) {
      var card = text.closest(".review");
      var button = card ? card.querySelector(".review__more") : null;
      if (!button) return;
      if (text.textContent.trim().length < 270) return;
      text.classList.add("is-clamped");
      button.hidden = false;
      button.addEventListener("click", function () {
        var open = text.classList.toggle("is-open");
        button.setAttribute("aria-expanded", String(open));
        button.textContent = open ? "Ler menos" : "Ler mais";
      });
    });
  }

  /* ---------- reveal ---------- */
  function initReveal() {
    var items = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
    if (!items.length) return;
    if (REDUCE || !("IntersectionObserver" in window)) {
      items.forEach(function (item) { item.classList.add("is-visible"); });
      return;
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    items.forEach(function (item) { observer.observe(item); });
  }

  /* ---------- ano no rodapé ---------- */
  function initMisc() {
    Array.prototype.forEach.call(document.querySelectorAll("[data-year]"), function (node) {
      node.textContent = String(new Date().getFullYear());
    });
  }

  function init() {
    initHeader();
    initRoutes();
    initTrips();
    initLightbox();
    initCarousels(document);
    initReviews();
    initReveal();
    initMisc();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
