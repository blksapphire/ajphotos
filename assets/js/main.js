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

  /* ---- Booking sheet ------------------------------------------------- */
  var bookDialog = document.getElementById("booking");
  var bookForm = document.getElementById("booking-form");
  var bookClose = document.getElementById("booking-close");
  var bookError = document.getElementById("bk-error");
  var bookMail = document.getElementById("bk-mail");
  var bookOpeners = document.querySelectorAll("[data-book]");
  var bookLast = null;

  if (bookDialog && bookForm) {
    var bkName = document.getElementById("bk-name");
    var bkPhone = document.getElementById("bk-phone");
    var bkType = document.getElementById("bk-type");
    var bkDate = document.getElementById("bk-date");
    var bkPlace = document.getElementById("bk-place");
    var bkNotes = document.getElementById("bk-notes");

    var waNumber = bookDialog.getAttribute("data-whatsapp") || "2347036082126";
    var bookEmail = bookDialog.getAttribute("data-email") || "hello@agtakes.pictures";

    var months = [
      "January", "February", "March", "April", "May", "June",
      "July", "August", "September", "October", "November", "December"
    ];

    function prettyDate(value) {
      if (!value) return "";
      var bits = value.split("-");
      if (bits.length !== 3) return value;
      var month = parseInt(bits[1], 10);
      var day = parseInt(bits[2], 10);
      if (!month || !day || month < 1 || month > 12) return value;
      return day + " " + months[month - 1] + " " + bits[0];
    }

    function bookingMessage() {
      var lines = [
        "Hello Alaka, I'd like to book a sitting.",
        "",
        "Name: " + bkName.value.replace(/\s+/g, " ").trim(),
        "Phone: " + bkPhone.value.replace(/\s+/g, " ").trim(),
        "Sitting: " + bkType.value,
        "Preferred date: " + (prettyDate(bkDate.value) || "Flexible"),
        "Where: " + bkPlace.value
      ];
      var notes = bkNotes.value.trim();
      if (notes) lines.push("Notes: " + notes);
      return lines.join("\n");
    }

    function updateBookMail() {
      if (!bookMail) return;
      var who = bkName.value.replace(/\s+/g, " ").trim();
      var subject = "Sitting enquiry" + (who ? " — " + who : "");
      bookMail.href =
        "mailto:" + bookEmail +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(bookingMessage());
    }

    bookForm.addEventListener("input", function (e) {
      var field = e.target;
      if (field && field.hasAttribute && field.hasAttribute("required") && field.value.trim()) {
        field.removeAttribute("aria-invalid");
        var wrap = field.closest(".field");
        if (wrap) wrap.classList.remove("is-invalid");
        if (!bookForm.querySelector('[aria-invalid="true"]')) bookError.hidden = true;
      }
      updateBookMail();
    });

    bookForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var required = bookForm.querySelectorAll("[required]");
      var firstBad = null;
      for (var i = 0; i < required.length; i++) {
        var bad = !required[i].value.trim();
        required[i].setAttribute("aria-invalid", String(bad));
        var wrap = required[i].closest(".field");
        if (wrap) wrap.classList.toggle("is-invalid", bad);
        if (bad && !firstBad) firstBad = required[i];
      }
      if (firstBad) {
        bookError.hidden = false;
        firstBad.focus();
        return;
      }
      bookError.hidden = true;
      updateBookMail();
      var url = "https://wa.me/" + waNumber + "?text=" + encodeURIComponent(bookingMessage());
      var win = window.open(url, "_blank");
      if (win) {
        try { win.opener = null; } catch (err) {}
      } else {
        window.location.href = url;
      }
    });

    bookClose.addEventListener("click", function () {
      bookDialog.close();
    });

    bookDialog.addEventListener("click", function (e) {
      if (e.target === bookDialog) bookDialog.close();
    });

    bookDialog.addEventListener("close", function () {
      document.body.classList.remove("is-locked");
      var target = bookLast;
      if (target && target.getClientRects().length === 0) target = menuBtn;
      if (target && typeof target.focus === "function") target.focus({ preventScroll: true });
    });

    updateBookMail();
  }

  function openBooking(e) {
    if (e) e.preventDefault();
    if (menuBtn.getAttribute("aria-expanded") === "true") setMenu(false);
    if (!bookDialog) return;
    bookLast = e ? e.currentTarget : null;
    if (typeof bookDialog.showModal === "function") {
      if (!bookDialog.open) bookDialog.showModal();
    } else {
      bookDialog.setAttribute("open", "");
    }
    if (bookError) bookError.hidden = true;
    document.body.classList.add("is-locked");
    var firstField = bookForm ? bookForm.querySelector("input, select, textarea") : null;
    if (firstField) firstField.focus({ preventScroll: true });
    if (e) e.stopPropagation();
  }

  for (var o = 0; o < bookOpeners.length; o++) {
    bookOpeners[o].addEventListener("click", openBooking);
  }
})();
