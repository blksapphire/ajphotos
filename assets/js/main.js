/* AGTakes Pictures — small, hand-rolled, no dependencies. */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- Header state -------------------------------------------------- */
  var head = document.getElementById("site-head");
  var ticking = false;

  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      head.classList.toggle("is-stuck", window.scrollY > 24);
      ticking = false;
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---- Lagos clock --------------------------------------------------- */
  var clockEls = document.querySelectorAll(".clock");
  var timeFmt;

  try {
    timeFmt = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
      timeZone: "Africa/Lagos"
    });
  } catch (e) {
    timeFmt = null;
  }

  function tick() {
    if (!timeFmt) return;
    var t = timeFmt.format(new Date());
    for (var i = 0; i < clockEls.length; i++) clockEls[i].textContent = t;
  }
  tick();
  window.setInterval(tick, 20000);

  /* ---- Mobile menu --------------------------------------------------- */
  var menuBtn = document.getElementById("menu-btn");
  var menu = document.getElementById("mobile-menu");

  function setMenu(open) {
    menuBtn.setAttribute("aria-expanded", String(open));
    var label = menuBtn.querySelector(".menu-btn__label");
    if (label) label.textContent = open ? "Close" : "Menu";
    menu.hidden = !open;
    document.body.classList.toggle("is-locked", open);
    if (open) {
      var first = menu.querySelector("a");
      if (first) first.focus({ preventScroll: true });
    }
  }

  menuBtn.addEventListener("click", function () {
    setMenu(menuBtn.getAttribute("aria-expanded") !== "true");
  });

  menu.addEventListener("click", function (e) {
    if (e.target.closest("a")) setMenu(false);
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && menuBtn.getAttribute("aria-expanded") === "true") {
      setMenu(false);
      menuBtn.focus();
    }
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth > 900 && menuBtn.getAttribute("aria-expanded") === "true") {
      setMenu(false);
    }
  });

  /* ---- Reveals ------------------------------------------------------- */
  var frames = document.querySelectorAll(".frame, [data-reveal]");

  if (reduceMotion || !("IntersectionObserver" in window)) {
    for (var f = 0; f < frames.length; f++) frames[f].classList.add("is-in");
  } else {
    var batch = 0;
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var el = entry.target;
          var delay = Math.min(batch * 80, 240);
          batch++;
          window.setTimeout(function () {
            el.classList.add("is-in");
          }, delay);
          io.unobserve(el);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );

    for (var j = 0; j < frames.length; j++) io.observe(frames[j]);
  }

  /* ---- Nav current section ------------------------------------------ */
  var sections = ["work", "about", "rates", "contact"];
  var navLinks = {};

  for (var n = 0; n < sections.length; n++) {
    var section = document.getElementById(sections[n]);
    var link = document.querySelector('.nav a[href="#' + sections[n] + '"]');
    if (section && link) navLinks[sections[n]] = link;
  }

  if ("IntersectionObserver" in window) {
    var spy = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          for (var id in navLinks) navLinks[id].removeAttribute("aria-current");
          if (navLinks[entry.target.id]) {
            navLinks[entry.target.id].setAttribute("aria-current", "true");
          }
        });
      },
      { rootMargin: "-42% 0px -52% 0px", threshold: 0 }
    );

    for (var s = 0; s < sections.length; s++) {
      var sec = document.getElementById(sections[s]);
      if (sec) spy.observe(sec);
    }
  }

  /* ---- Lightbox ------------------------------------------------------ */
  var triggers = Array.prototype.slice.call(document.querySelectorAll("[data-zoom]"));
  var dialog = document.getElementById("lightbox");
  var lbImg = document.getElementById("lb-img");
  var lbCap = document.getElementById("lb-cap");
  var lbCount = document.getElementById("lb-count");
  var lbClose = document.getElementById("lb-close");
  var lbPrev = document.getElementById("lb-prev");
  var lbNext = document.getElementById("lb-next");
  var items = [];
  var current = 0;

  triggers.forEach(function (btn) {
    var img = btn.querySelector("img");
    var fig = btn.closest("figure");
    var cap = fig ? fig.querySelector("figcaption") : null;
    if (!img) return;
    items.push({
      src: img.currentSrc || img.src,
      alt: img.alt || "",
      caption: cap ? cap.textContent.replace(/\s+/g, " ").trim() : ""
    });
    var index = items.length - 1;
    btn.addEventListener("click", function () {
      openAt(index);
    });
  });

  function pad(n) {
    return n < 10 ? "0" + n : String(n);
  }

  function render() {
    var item = items[current];
    if (!item) return;
    lbImg.src = item.src;
    lbImg.alt = item.alt;
    lbCap.textContent = item.caption;
    lbCount.textContent = pad(current + 1) + " / " + pad(items.length);
  }

  function openAt(index) {
    current = (index + items.length) % items.length;
    render();
    if (typeof dialog.showModal === "function") {
      dialog.showModal();
    } else {
      dialog.setAttribute("open", "");
    }
    document.body.classList.add("is-locked");
    lbClose.focus({ preventScroll: true });
  }

  function step(dir) {
    current = (current + dir + items.length) % items.length;
    render();
  }

  lbClose.addEventListener("click", function () {
    dialog.close();
  });

  lbPrev.addEventListener("click", function () {
    step(-1);
  });

  lbNext.addEventListener("click", function () {
    step(1);
  });

  dialog.addEventListener("keydown", function (e) {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      step(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      step(-1);
    }
  });

  dialog.addEventListener("click", function (e) {
    if (e.target === dialog) dialog.close();
  });

  dialog.addEventListener("close", function () {
    document.body.classList.remove("is-locked");
    lbImg.removeAttribute("src");
  });
})();
