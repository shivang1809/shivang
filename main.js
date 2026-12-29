/* ============================================================
   Shivang Yadav — portfolio
   Vanilla JS. No dependencies.
   ============================================================ */

(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- 1. Reveal on scroll ---------- */
  var revealables = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window && !reduceMotion) {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.08 }
    );
    revealables.forEach(function (el) { revealObserver.observe(el); });
  } else {
    revealables.forEach(function (el) { el.classList.add("is-in"); });
  }

  // safety net: never leave content invisible if the observer misses it
  var pendingReveal = Array.prototype.slice.call(revealables);

  function flushVisible() {
    if (!pendingReveal.length) return;
    var vh = window.innerHeight;
    pendingReveal = pendingReveal.filter(function (el) {
      var r = el.getBoundingClientRect();
      if ((r.top < vh * 0.96 && r.bottom > 0) || r.bottom <= 0) {
        el.classList.add("is-in");
        return false;
      }
      return true;
    });
  }

  window.addEventListener("load", flushVisible);
  window.addEventListener("resize", flushVisible, { passive: true });
  setTimeout(flushVisible, 2000);

  /* ---------- 2. Header, progress bar, back-to-top ---------- */
  var header = document.getElementById("site-header");
  var progressBar = document.getElementById("progress-bar");
  var railFill = document.getElementById("rail-fill");
  var toTopBtn = document.getElementById("to-top");

  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    var doc = document.documentElement;
    var max = doc.scrollHeight - window.innerHeight;
    var pct = max > 0 ? Math.min(100, Math.max(0, (y / max) * 100)) : 0;

    if (header) header.classList.toggle("is-stuck", y > 8);
    if (progressBar) progressBar.style.width = pct + "%";
    if (railFill) railFill.style.height = pct + "%";
    if (toTopBtn) toTopBtn.classList.toggle("is-visible", y > 520);

    flushVisible();
  }

  var ticking = false;
  window.addEventListener(
    "scroll",
    function () {
      if (!ticking) {
        window.requestAnimationFrame(function () {
          onScroll();
          ticking = false;
        });
        ticking = true;
      }
    },
    { passive: true }
  );
  onScroll();

  if (toTopBtn) {
    toTopBtn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    });
  }

  /* ---------- 3. Active section in nav + rail ---------- */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".nav a[href^='#']"));
  var railLinks = Array.prototype.slice.call(document.querySelectorAll(".rail-link"));
  var rail = document.getElementById("rail");
  var railCurrent = document.getElementById("rail-current");

  var sections = navLinks
    .map(function (link) {
      var id = link.getAttribute("href").slice(1);
      return { id: id, section: document.getElementById(id) };
    })
    .filter(function (item) { return item.section; });

  function setActiveSection(id) {
    navLinks.forEach(function (l) {
      l.classList.toggle("is-active", l.getAttribute("href") === "#" + id);
    });
    railLinks.forEach(function (l) {
      l.classList.toggle("is-active", l.getAttribute("href") === "#" + id);
    });

    if (rail) rail.classList.add("has-active");
    if (railCurrent) {
      var source = document.querySelector('.rail-link[href="#' + id + '"] .rail-label');
      railCurrent.textContent = source ? source.textContent : "";
    }
  }

  if ("IntersectionObserver" in window && sections.length) {
    var navObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var match = sections.filter(function (s) { return s.section === entry.target; })[0];
          if (match) setActiveSection(match.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach(function (s) { navObserver.observe(s.section); });
  }

  var heroEl = document.getElementById("top");
  if (heroEl && "IntersectionObserver" in window) {
    new IntersectionObserver(
      function (entries) {
        if (!entries[0].isIntersecting) return;
        navLinks.forEach(function (l) { l.classList.remove("is-active"); });
        railLinks.forEach(function (l) { l.classList.remove("is-active"); });
        if (rail) rail.classList.remove("has-active");
      },
      { rootMargin: "-20% 0px -60% 0px" }
    ).observe(heroEl);
  }

  /* ---------- 4. Mobile menu ---------- */
  var toggle = document.getElementById("nav-toggle");
  var nav = document.getElementById("nav");

  function closeMenu() {
    if (!toggle || !nav) return;
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open menu");
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });

    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) closeMenu();
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeMenu();
    });
  }

  /* ---------- 5. Mobile "read more" on project cards ---------- */
  document.querySelectorAll(".project-toggle").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var card = btn.closest(".project");
      if (!card) return;
      var open = card.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      btn.textContent = open ? "Read less" : "Read more";
    });
  });

  /* ---------- 6. Copy email ---------- */
  var copyBtn = document.getElementById("copy-email");

  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      var email = copyBtn.getAttribute("data-email") || "";

      function done() {
        var original = copyBtn.textContent;
        copyBtn.textContent = "Copied";
        copyBtn.classList.add("is-done");
        setTimeout(function () {
          copyBtn.textContent = original;
          copyBtn.classList.remove("is-done");
        }, 1600);
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(done).catch(fallback);
      } else {
        fallback();
      }

      function fallback() {
        var ta = document.createElement("textarea");
        ta.value = email;
        ta.setAttribute("readonly", "");
        ta.style.position = "absolute";
        ta.style.left = "-9999px";
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand("copy"); done(); } catch (err) { /* silent */ }
        document.body.removeChild(ta);
      }
    });
  }

  /* ---------- 7. Footer year ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- 8. Hero geometric field ---------- */
  var heroCanvas = document.getElementById("hero-canvas");
  var heroSection = document.querySelector(".hero");

  if (heroCanvas && heroSection && heroCanvas.getContext) {
    var hctx = heroCanvas.getContext("2d");
    var fieldDpr = Math.min(window.devicePixelRatio || 1, 2);
    var fieldW = 0, fieldH = 0;
    var fieldShapes = [];
    var fieldPointer = { x: -9999, y: -9999 };
    var fieldRunning = false, fieldRaf = 0, fieldLast = 0;

    var buildField = function () {
      var rect = heroSection.getBoundingClientRect();
      fieldW = Math.max(1, rect.width);
      fieldH = Math.max(1, rect.height);

      heroCanvas.width = Math.round(fieldW * fieldDpr);
      heroCanvas.height = Math.round(fieldH * fieldDpr);
      heroCanvas.style.width = fieldW + "px";
      heroCanvas.style.height = fieldH + "px";
      hctx.setTransform(fieldDpr, 0, 0, fieldDpr, 0, 0);

      var count = fieldW < 720 ? 8 : 15;
      fieldShapes = [];
      for (var i = 0; i < count; i++) {
        fieldShapes.push({
          x: Math.random() * fieldW,
          y: Math.random() * fieldH,
          size: 26 + Math.random() * 62,
          phase: Math.random() * Math.PI * 2,
          sides: 3 + Math.floor(Math.random() * 4),
          rot: Math.random() * Math.PI * 2,
          spin: (Math.random() - 0.5) * 0.00035,
          vx: (Math.random() - 0.5) * 0.012,
          vy: (Math.random() - 0.5) * 0.012
        });
      }
    };

    var drawField = function (now) {
      var time = typeof now === "number" ? now : performance.now();
      var dt = fieldLast ? Math.min(40, time - fieldLast) : 16;
      fieldLast = time;

      hctx.clearRect(0, 0, fieldW, fieldH);

      for (var i = 0; i < fieldShapes.length; i++) {
        var s = fieldShapes[i];
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        s.rot += s.spin * dt;

        var m = s.size + 24;
        if (s.x < -m) s.x = fieldW + m;
        if (s.x > fieldW + m) s.x = -m;
        if (s.y < -m) s.y = fieldH + m;
        if (s.y > fieldH + m) s.y = -m;

        var breathe = 1 + Math.sin(time * 0.0012 + s.phase) * 0.06;

        var dx = s.x - fieldPointer.x;
        var dy = s.y - fieldPointer.y;
        var d = Math.sqrt(dx * dx + dy * dy);
        var glow = d < 240 ? Math.pow(1 - d / 240, 2) : 0;

        hctx.save();
        hctx.translate(s.x, s.y);
        hctx.rotate(s.rot);
        hctx.beginPath();
        for (var k = 0; k < s.sides; k++) {
          var a = (k / s.sides) * Math.PI * 2;
          var px = Math.cos(a) * s.size * breathe;
          var py = Math.sin(a) * s.size * breathe;
          if (k === 0) hctx.moveTo(px, py); else hctx.lineTo(px, py);
        }
        hctx.closePath();
        hctx.lineWidth = 1;
        hctx.strokeStyle = glow > 0.02
          ? "rgba(255, 90, 43, " + (0.12 + glow * 0.75).toFixed(3) + ")"
          : "rgba(255, 255, 255, 0.10)";
        hctx.stroke();
        hctx.restore();
      }

      if (fieldRunning) fieldRaf = window.requestAnimationFrame(drawField);
    };

    var startField = function () {
      if (fieldRunning) return;
      fieldRunning = true;
      fieldRaf = window.requestAnimationFrame(drawField);
    };

    var stopField = function () {
      fieldRunning = false;
      window.cancelAnimationFrame(fieldRaf);
    };

    buildField();
    if (reduceMotion) {
      drawField();
    } else {
      startField();
    }

    window.addEventListener(
      "resize",
      function () {
        buildField();
        if (reduceMotion) drawField();
      },
      { passive: true }
    );

    heroSection.addEventListener("pointermove", function (e) {
      var rect = heroSection.getBoundingClientRect();
      fieldPointer.x = e.clientX - rect.left;
      fieldPointer.y = e.clientY - rect.top;
    });

    heroSection.addEventListener("pointerleave", function () {
      fieldPointer.x = -9999;
      fieldPointer.y = -9999;
    });

    if ("IntersectionObserver" in window) {
      new IntersectionObserver(
        function (entries) {
          if (entries[0].isIntersecting) {
            if (!reduceMotion) startField();
          } else {
            stopField();
          }
        },
        { threshold: 0 }
      ).observe(heroSection);
    }
  }

  /* ---------- 9. Cursor follower ---------- */
  var ring = document.getElementById("cursor-ring");
  var ringOuter = document.getElementById("cursor-ring-outer");

  if (ring && window.matchMedia("(pointer: fine)").matches && !reduceMotion) {
    var ringX = 0, ringY = 0, ringTX = 0, ringTY = 0;
    var ringScale = 1, ringTargetScale = 1, ringOn = false;
    var outerX = 0, outerY = 0, outerScale = 1, outerTargetScale = 1;

    document.addEventListener("pointermove", function (e) {
      ringTX = e.clientX;
      ringTY = e.clientY;
      if (!ringOn) {
        ringOn = true;
        ringX = ringTX; ringY = ringTY;
        outerX = ringTX; outerY = ringTY;
        ring.classList.add("is-on");
        if (ringOuter) ringOuter.classList.add("is-on");
      }
    });

    document.addEventListener("pointerleave", function () {
      ringOn = false;
      ring.classList.remove("is-on", "is-hover");
      if (ringOuter) ringOuter.classList.remove("is-on", "is-hover");
    });

    document.addEventListener("pointerover", function (e) {
      var hit = e.target && e.target.closest
        ? e.target.closest("a, button, .chip, .project, .venture")
        : null;
      ringTargetScale = hit ? 1.7 : 1;
      outerTargetScale = hit ? 1.35 : 1;
      ring.classList.toggle("is-hover", !!hit);
      if (ringOuter) ringOuter.classList.toggle("is-hover", !!hit);
    });

    (function ringLoop() {
      ringX += (ringTX - ringX) * 0.2;
      ringY += (ringTY - ringY) * 0.2;
      ringScale += (ringTargetScale - ringScale) * 0.16;
      ring.style.transform =
        "translate3d(" + ringX.toFixed(1) + "px," + ringY.toFixed(1) + "px,0) scale(" + ringScale.toFixed(3) + ")";

      outerX += (ringTX - outerX) * 0.07;
      outerY += (ringTY - outerY) * 0.07;
      outerScale += (outerTargetScale - outerScale) * 0.1;
      if (ringOuter) {
        ringOuter.style.transform =
          "translate3d(" + outerX.toFixed(1) + "px," + outerY.toFixed(1) + "px,0) scale(" + outerScale.toFixed(3) + ")";
      }

      window.requestAnimationFrame(ringLoop);
    })();
  }

  /* ---------- 10. Buttons lean toward the pointer ---------- */
  if (!reduceMotion && window.matchMedia("(pointer: fine)").matches) {
    document.querySelectorAll(".btn").forEach(function (btn) {
      btn.addEventListener("pointermove", function (e) {
        var r = btn.getBoundingClientRect();
        var dx = e.clientX - (r.left + r.width / 2);
        var dy = e.clientY - (r.top + r.height / 2);
        btn.style.transform =
          "translate(" + (dx * 0.12).toFixed(2) + "px," + (dy * 0.18).toFixed(2) + "px)";
      });
      btn.addEventListener("pointerleave", function () {
        btn.style.transform = "";
      });
    });
  }


  /* ---------- 11. Every heading ripples near the pointer ---------- */
  var waveTargets = Array.prototype.slice.call(
    document.querySelectorAll("main h1, main h2, main h3")
  );

  if (waveTargets.length && window.matchMedia("(pointer: fine)").matches && !reduceMotion) {
    var waveChars = [];
    var waveRects = [];
    var wavePointer = { x: -9999, y: -9999 };

    var splitText = function (root, out) {
      Array.prototype.slice.call(root.childNodes).forEach(function (node) {
        if (node.nodeType === 3) {
          var text = node.nodeValue;
          if (!text.trim()) return;

          var frag = document.createDocumentFragment();
          text.split(/(\s+)/).forEach(function (part) {
            if (!part) return;
            if (/^\s+$/.test(part)) {
              frag.appendChild(document.createTextNode(part));
              return;
            }
            var w = document.createElement("span");
            w.className = "w";
            w.setAttribute("aria-hidden", "true");
            for (var i = 0; i < part.length; i++) {
              var c = document.createElement("span");
              c.className = "ch";
              c.textContent = part[i];
              w.appendChild(c);
              out.push(c);
            }
            frag.appendChild(w);
          });

          root.replaceChild(frag, node);
        } else if (node.nodeType === 1) {
          if (node.classList.contains("venture-arrow")) return;
          if (node.tagName === "A") {
            var clone = node.cloneNode(true);
            var arrow = clone.querySelector(".venture-arrow");
            if (arrow) arrow.remove();
            node.setAttribute("aria-label", clone.textContent.replace(/\s+/g, " ").trim());
          }
          splitText(node, out);
        }
      });
    };

    waveTargets.forEach(function (el) {
      var label = el.textContent.replace(/\s+/g, " ").trim();
      if (!label) return;
      el.setAttribute("aria-label", label);
      splitText(el, waveChars);
    });

    var measureWave = function () {
      waveRects = waveChars.map(function (c) { return c.getBoundingClientRect(); });
    };

    var measureQueued = false;
    var queueMeasure = function () {
      if (measureQueued) return;
      measureQueued = true;
      window.requestAnimationFrame(function () {
        measureWave();
        measureQueued = false;
      });
    };

    measureWave();
    window.addEventListener("resize", measureWave);
    window.addEventListener("scroll", queueMeasure, { passive: true });

    document.addEventListener("pointermove", function (e) {
      wavePointer.x = e.clientX;
      wavePointer.y = e.clientY;
    });

    document.addEventListener("pointerleave", function () {
      wavePointer.x = -9999;
      wavePointer.y = -9999;
    });

    var waveLoop = function () {
      for (var i = 0; i < waveChars.length; i++) {
        var r = waveRects[i];
        if (!r) continue;

        var cx = r.left + r.width / 2;
        var cy = r.top + r.height / 2;
        var dx = cx - wavePointer.x;
        var dy = cy - wavePointer.y;
        var d = Math.sqrt(dx * dx + dy * dy);
        var R = 130;
        var t = d < R ? 1 - d / R : 0;
        t = t * t;

        if (t > 0.002) {
          waveChars[i].style.transform =
            "translateY(" + (-t * 20).toFixed(2) + "px) scale(" + (1 + t * 0.18).toFixed(3) + ")";
          var cr = Math.round(241 + (255 - 241) * t);
          var cg = Math.round(241 + (90 - 241) * t);
          var cb = Math.round(238 + (43 - 238) * t);
          waveChars[i].style.color = "rgb(" + cr + "," + cg + "," + cb + ")";
        } else {
          waveChars[i].style.transform = "";
          waveChars[i].style.color = "";
        }
      }
      window.requestAnimationFrame(waveLoop);
    };

    waveLoop();
  }

})();
