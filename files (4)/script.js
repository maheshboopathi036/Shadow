/* ============================================================
   MAHESH BOOPATHI — FUTURISTIC EDITING LAB PORTFOLIO
   Interactions & animation
   ============================================================ */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- media helpers (Drive / YouTube / local file) ---------- */
  function driveThumb(id) { return "https://drive.google.com/thumbnail?id=" + id + "&sz=w1000"; }
  function driveEmbed(id) { return "https://drive.google.com/file/d/" + id + "/preview"; }
  function youtubeThumb(id) { return "https://img.youtube.com/vi/" + id + "/hqdefault.jpg"; }
  function youtubeEmbed(id) { return "https://www.youtube.com/embed/" + id; }

  // Returns { thumb, embedEl } where embedEl is a DOM node (video or iframe)
  function buildMediaEl(edit, opts) {
    opts = opts || {};
    var el;
    if (edit.driveId) {
      el = document.createElement("iframe");
      el.src = driveEmbed(edit.driveId);
      el.setAttribute("allow", "autoplay; fullscreen");
      el.setAttribute("allowfullscreen", "");
      el.loading = "lazy";
      el.style.border = "0";
      el.style.width = "100%";
      el.style.height = opts.height || "100%";
    } else if (edit.youtubeId) {
      el = document.createElement("iframe");
      el.src = youtubeEmbed(edit.youtubeId) + (opts.autoplay ? "?autoplay=1" : "");
      el.setAttribute("allow", "autoplay; fullscreen");
      el.setAttribute("allowfullscreen", "");
      el.loading = "lazy";
      el.style.border = "0";
      el.style.width = "100%";
      el.style.height = opts.height || "100%";
    } else if (edit.video) {
      el = document.createElement("video");
      el.src = edit.video;
      if (edit.thumbnail) el.poster = edit.thumbnail;
      el.controls = true;
      el.playsInline = true;
      el.preload = "metadata";
      el.style.width = "100%";
      el.style.height = opts.height || "100%";
      el.style.objectFit = "cover";
      if (opts.autoplay) { el.autoplay = true; el.muted = false; }
    } else {
      el = document.createElement("div");
      el.textContent = "Add a driveId, youtubeId or video path in edits-data.js";
      el.style.cssText = "display:flex;align-items:center;justify-content:center;height:100%;color:#9aa1c2;font-family:var(--font-mono);font-size:12px;padding:20px;text-align:center;";
    }
    return el;
  }

  function thumbFor(edit) {
    if (edit.thumbnail) return edit.thumbnail;
    if (edit.driveId) return driveThumb(edit.driveId);
    if (edit.youtubeId) return youtubeThumb(edit.youtubeId);
    return null;
  }

  /* ---------- cursor glow ---------- */
  var glow = document.getElementById("cursorGlow");
  if (glow && !reduceMotion && matchMedia("(hover:hover)").matches) {
    window.addEventListener("pointermove", function (e) {
      glow.style.transform = "translate(" + (e.clientX - 190) + "px," + (e.clientY - 190) + "px)";
    }, { passive: true });
  }

  /* ---------- navbar scrolled state ---------- */
  var navbar = document.getElementById("navbar");
  function onScroll() {
    if (window.scrollY > 40) navbar.classList.add("scrolled");
    else navbar.classList.remove("scrolled");

    var floatBar = document.getElementById("floatBar");
    if (floatBar) {
      if (window.scrollY > window.innerHeight * 0.6) floatBar.classList.add("visible");
      else floatBar.classList.remove("visible");
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- mobile nav toggle ---------- */
  var navToggle = document.getElementById("navToggle");
  var navLinks = document.getElementById("navLinks");
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", function () {
      var open = navLinks.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
      navToggle.classList.toggle("is-open", open);
    });
    navLinks.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        navLinks.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------- scroll reveal ---------- */
  var revealEls = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -60px 0px" });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in-view"); });
  }

  /* ---------- magnetic buttons ---------- */
  if (!reduceMotion && matchMedia("(hover:hover)").matches) {
    document.querySelectorAll(".magnetic").forEach(function (btn) {
      btn.addEventListener("mousemove", function (e) {
        var r = btn.getBoundingClientRect();
        var x = e.clientX - r.left - r.width / 2;
        var y = e.clientY - r.top - r.height / 2;
        btn.style.transform = "translate(" + x * 0.25 + "px," + y * 0.35 + "px)";
      });
      btn.addEventListener("mouseleave", function () {
        btn.style.transform = "translate(0,0)";
      });
    });
  }

  /* ---------- hero HUD clock ---------- */
  var hudTime = document.getElementById("hudTime");
  var startedAt = Date.now();
  if (hudTime) {
    setInterval(function () {
      var s = Math.floor((Date.now() - startedAt) / 1000);
      var hh = String(Math.floor(s / 3600)).padStart(2, "0");
      var mm = String(Math.floor((s % 3600) / 60)).padStart(2, "0");
      var ss = String(s % 60).padStart(2, "0");
      hudTime.textContent = hh + ":" + mm + ":" + ss;
    }, 1000);
  }

  /* ---------- hero timeline canvas (editing-software inspired particles) ---------- */
  var canvas = document.getElementById("timelineCanvas");
  if (canvas && !reduceMotion) {
    var ctx = canvas.getContext("2d");
    var w, h, particles = [];
    var TRACKS = 4;

    function resize() {
      w = canvas.width = canvas.offsetWidth * devicePixelRatio;
      h = canvas.height = canvas.offsetHeight * devicePixelRatio;
    }
    window.addEventListener("resize", resize);
    resize();

    function makeParticle() {
      var track = Math.floor(Math.random() * TRACKS);
      return {
        track: track,
        x: Math.random() * w,
        y: (h / (TRACKS + 1)) * (track + 1),
        len: (30 + Math.random() * 90) * devicePixelRatio,
        speed: (0.15 + Math.random() * 0.35) * devicePixelRatio,
        hue: Math.random() > 0.5 ? "139,92,246" : "34,211,238",
        alpha: 0.12 + Math.random() * 0.18
      };
    }
    for (var i = 0; i < 26; i++) particles.push(makeParticle());

    function draw() {
      ctx.clearRect(0, 0, w, h);

      // faint track lines
      ctx.strokeStyle = "rgba(255,255,255,0.04)";
      ctx.lineWidth = 1;
      for (var t = 1; t <= TRACKS; t++) {
        var y = (h / (TRACKS + 1)) * t;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      particles.forEach(function (p) {
        var grad = ctx.createLinearGradient(p.x, p.y, p.x + p.len, p.y);
        grad.addColorStop(0, "rgba(" + p.hue + ",0)");
        grad.addColorStop(0.5, "rgba(" + p.hue + "," + p.alpha + ")");
        grad.addColorStop(1, "rgba(" + p.hue + ",0)");
        ctx.fillStyle = grad;
        ctx.fillRect(p.x, p.y - 2 * devicePixelRatio, p.len, 4 * devicePixelRatio);

        p.x += p.speed;
        if (p.x > w + p.len) { p.x = -p.len; p.y = (h / (TRACKS + 1)) * (p.track + 1); }
      });

      requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
  }

  /* ---------- featured edit ---------- */
  if (typeof FEATURED_EDIT !== "undefined") {
    var fMedia = document.getElementById("featuredMedia");
    var fTitle = document.getElementById("featuredTitle");
    var fDesc = document.getElementById("featuredDesc");
    var fSoftware = document.getElementById("featuredSoftware");

    if (fMedia) {
      var tag = fMedia.querySelector(".featured-tag");
      var mediaEl = buildMediaEl(FEATURED_EDIT, { height: "100%" });
      mediaEl.style.position = "relative";
      mediaEl.style.zIndex = "1";
      mediaEl.style.minHeight = "260px";
      fMedia.style.minHeight = "260px";
      fMedia.insertBefore(mediaEl, tag);
    }
    if (fTitle) fTitle.textContent = FEATURED_EDIT.title || fTitle.textContent;
    if (fDesc) fDesc.textContent = FEATURED_EDIT.description || fDesc.textContent;
    if (fSoftware) fSoftware.textContent = FEATURED_EDIT.software || fSoftware.textContent;
  }

  /* ---------- edits gallery ---------- */
  var grid = document.getElementById("editGrid");
  var lightbox = document.getElementById("lightbox");
  var lightboxMedia = document.getElementById("lightboxMedia");
  var lightboxClose = document.getElementById("lightboxClose");

  function openLightbox(edit) {
    if (!lightbox || !lightboxMedia) return;
    lightboxMedia.innerHTML = "";
    var el = buildMediaEl(edit, { height: "480px", autoplay: true });
    el.style.borderRadius = "14px";
    el.style.background = "#000";
    el.style.minHeight = "260px";
    lightboxMedia.appendChild(el);
    lightbox.classList.add("open");
  }
  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("open");
    if (lightboxMedia) lightboxMedia.innerHTML = "";
  }
  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightbox) lightbox.addEventListener("click", function (e) { if (e.target === lightbox) closeLightbox(); });
  window.addEventListener("keydown", function (e) { if (e.key === "Escape") closeLightbox(); });

  function renderGrid(list) {
    if (!grid) return;
    grid.innerHTML = "";
    if (!list.length) {
      grid.innerHTML = '<div class="edit-empty">No edits in this category yet — add one in edits-data.js.</div>';
      return;
    }
    list.forEach(function (edit) {
      var card = document.createElement("div");
      card.className = "edit-card";
      card.setAttribute("data-category", edit.category || "");

      var thumbSrc = thumbFor(edit);
      var thumbHtml = thumbSrc
        ? '<img src="' + thumbSrc + '" alt="' + (edit.title || "") + '" loading="lazy">'
        : '';

      card.innerHTML =
        '<div class="edit-thumb">' + thumbHtml +
          '<div class="edit-play"><span>' +
            '<svg viewBox="0 0 24 24" width="20" height="20"><path fill="currentColor" d="M8 5v14l11-7z"/></svg>' +
          '</span></div>' +
        '</div>' +
        '<div class="edit-body">' +
          '<span class="edit-cat">' + (edit.categoryLabel || "") + '</span>' +
          '<h4>' + (edit.title || "") + '</h4>' +
          '<p class="edit-desc">' + (edit.description || "") + '</p>' +
          '<span class="edit-software">' + (edit.software || "") + '</span>' +
        '</div>';

      card.addEventListener("click", function () { openLightbox(edit); });
      grid.appendChild(card);
    });
  }

  var allEdits = (typeof EDITS !== "undefined") ? EDITS : [];
  renderGrid(allEdits);

  var filterBtns = document.querySelectorAll(".filter-btn");
  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      filterBtns.forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
      var f = btn.getAttribute("data-filter");
      renderGrid(f === "all" ? allEdits : allEdits.filter(function (e) { return e.category === f; }));
    });
  });

})();
