/* A Step Above Child Care
   Classic script (not an ES module) so the site opens from a file
   or any static host. Settings live in site-config.js. */
(function () {
  "use strict";

  var CONFIG = window.SITE_CONFIG || {};

  function ready(fn) {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", fn);
    } else {
      fn();
    }
  }

  function normalizeUrl(value) {
    var url = (value || "").trim();
    if (!url) return "";
    if (/^https?:\/\//i.test(url)) return url;
    return "https://" + url;
  }

  function phoneDigits(value) {
    return (value || "").replace(/\D/g, "");
  }

  function telValue() {
    if (CONFIG.phoneTel) {
      var raw = String(CONFIG.phoneTel).trim();
      return raw.indexOf("+") === 0 ? raw : "+" + raw.replace(/\D/g, "");
    }
    var digits = phoneDigits(CONFIG.phone);
    if (digits.length === 10) return "+1" + digits;
    if (digits.length === 11) return "+" + digits;
    return "+" + digits;
  }

  function schemaPhone() {
    var digits = phoneDigits(CONFIG.phone || telValue());
    if (digits.length === 11 && digits.charAt(0) === "1") digits = digits.slice(1);
    if (digits.length === 10) {
      return "+1-" + digits.slice(0, 3) + "-" + digits.slice(3, 6) + "-" + digits.slice(6);
    }
    return CONFIG.phone || "";
  }

  function typeList(node) {
    var t = node["@type"];
    if (!t) return [];
    return Array.isArray(t) ? t : [t];
  }

  function currentFile() {
    var file = location.pathname.split("/").pop();
    return file || "index.html";
  }

  function applyPhone() {
    var labelPhone = CONFIG.phone || "";
    var href = "tel:" + telValue();
    document.querySelectorAll("[data-phone-label]").forEach(function (el) {
      var template = el.getAttribute("data-phone-label") || "{phone}";
      el.textContent = template.split("{phone}").join(labelPhone);
    });
    document.querySelectorAll('a[href^="tel:"]').forEach(function (el) {
      el.setAttribute("href", href);
    });
  }

  function applyEmail() {
    var real = !CONFIG.emailIsPlaceholder && CONFIG.email;
    document.querySelectorAll("[data-email-slot]").forEach(function (slot) {
      slot.replaceChildren();
      if (real) {
        var link = document.createElement("a");
        link.href = "mailto:" + CONFIG.email;
        link.textContent = CONFIG.email;
        slot.appendChild(link);
      } else {
        var note = document.createElement("p");
        note.textContent = "Email coming soon";
        slot.appendChild(note);
      }
    });
  }

  function applyHours() {
    var hours = CONFIG.hours || {};
    var lines = Array.isArray(hours.lines) ? hours.lines : [];
    var note = hours.note || "Contact us for current hours.";
    document.querySelectorAll("[data-hours]").forEach(function (block) {
      var noteEl = block.querySelector("[data-hours-note]");
      var list = block.querySelector("[data-hours-lines]");
      if (lines.length && list) {
        list.replaceChildren();
        lines.forEach(function (line) {
          var dt = document.createElement("dt");
          dt.textContent = line.days || "";
          var dd = document.createElement("dd");
          dd.textContent = line.time || "";
          list.append(dt, dd);
        });
        list.hidden = false;
        if (noteEl) noteEl.hidden = true;
      } else if (noteEl) {
        noteEl.hidden = false;
        noteEl.textContent = note;
        if (list) {
          list.hidden = true;
          list.replaceChildren();
        }
      }
    });
  }

  function applySocial() {
    var items = [
      ["facebook", CONFIG.social && CONFIG.social.facebook, "Facebook"],
      ["instagram", CONFIG.social && CONFIG.social.instagram, "Instagram"],
    ];
    items.forEach(function (item) {
      var key = item[0];
      var href = normalizeUrl(item[1]);
      var label = item[2];
      document.querySelectorAll('[data-social="' + key + '"]').forEach(function (el) {
        var sr = el.querySelector(".sr-only");
        if (href) {
          el.href = href;
          el.target = "_blank";
          el.rel = "noopener noreferrer";
          el.removeAttribute("aria-disabled");
          el.removeAttribute("tabindex");
          el.classList.remove("is-disabled");
          el.title = label;
          if (sr) sr.textContent = label;
        } else {
          el.removeAttribute("href");
          el.removeAttribute("target");
          el.setAttribute("aria-disabled", "true");
          el.tabIndex = -1;
          el.classList.add("is-disabled");
          el.title = label + " link coming soon";
          if (sr) sr.textContent = label + " (link coming soon)";
        }
      });
    });
  }

  function applyPhotos() {
    var photos = CONFIG.photos || {};
    document.querySelectorAll("[data-photo]").forEach(function (slot) {
      var path = (photos[slot.dataset.photo] || "").trim();
      if (!path) return;
      var img = document.createElement("img");
      img.className = "photo-slot__img";
      img.alt = slot.dataset.alt || "";
      img.addEventListener("load", function () {
        var visual = slot.querySelector(".photo-slot__visual");
        if (visual && !visual.contains(img)) visual.appendChild(img);
        slot.classList.add("has-photo");
      });
      img.addEventListener("error", function () {
        img.remove();
        slot.classList.remove("has-photo");
      });
      img.src = path;
    });
    var outside = (photos.outsidePhoto || "").trim();
    if (!outside) return;
    document.querySelectorAll("[data-outside-photo]").forEach(function (img) {
      img.src = outside;
      var opener = img.closest("[data-full]");
      if (opener) opener.setAttribute("data-full", outside);
    });
  }

  function setupBlocks() {
    var tabs = document.querySelectorAll("[data-block-tab]");
    if (!tabs.length) return;
    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        var id = tab.getAttribute("aria-controls");
        tabs.forEach(function (other) {
          var on = other === tab;
          other.setAttribute("aria-selected", on ? "true" : "false");
          other.tabIndex = on ? 0 : -1;
        });
        document.querySelectorAll("[data-block-panel]").forEach(function (panel) {
          panel.hidden = panel.id !== id;
          if (!panel.hidden) {
            panel.querySelectorAll("[data-film]").forEach(updateFilm);
          }
        });
      });
    });
  }

  function visibleCards(track) {
    return Array.prototype.filter.call(track.children, function (card) {
      return !card.hidden && card.classList.contains("film__card");
    });
  }

  function updateFilm(film) {
    var track = film.querySelector(".film__track");
    var indexEl = film.querySelector("[data-film-index]");
    var totalEl = film.querySelector("[data-film-total]");
    if (!track) return;
    var cards = visibleCards(track);
    if (totalEl) totalEl.textContent = String(cards.length);
    if (!cards.length) {
      if (indexEl) indexEl.textContent = "0";
      return;
    }
    var left = track.getBoundingClientRect().left;
    var best = 0;
    var bestDist = Infinity;
    cards.forEach(function (card, i) {
      var dist = Math.abs(card.getBoundingClientRect().left - left);
      if (dist < bestDist) {
        bestDist = dist;
        best = i;
      }
    });
    if (indexEl) indexEl.textContent = String(best + 1);
  }

  function setupFilms() {
    document.querySelectorAll("[data-film]").forEach(function (film) {
      var track = film.querySelector(".film__track");
      if (!track) return;
      var prev = film.querySelector(".film__arrow--prev");
      var next = film.querySelector(".film__arrow--next");
      function step(dir) {
        var amount = Math.max(track.clientWidth * 0.8, 220) * dir;
        track.scrollBy({ left: amount, behavior: "smooth" });
      }
      if (prev) prev.addEventListener("click", function () { step(-1); });
      if (next) next.addEventListener("click", function () { step(1); });
      track.addEventListener("scroll", function () { updateFilm(film); }, { passive: true });
      film.querySelectorAll("[data-room-filter]").forEach(function (button) {
        button.addEventListener("click", function () {
          var filter = button.getAttribute("data-room-filter");
          film.querySelectorAll("[data-room-filter]").forEach(function (other) {
            var on = other === button;
            other.classList.toggle("is-on", on);
            other.setAttribute("aria-pressed", on ? "true" : "false");
          });
          Array.prototype.forEach.call(track.children, function (card) {
            if (!card.classList.contains("film__card")) return;
            var room = card.getAttribute("data-room");
            card.hidden = filter !== "all" && room !== filter;
          });
          track.scrollTo({ left: 0, behavior: "auto" });
          updateFilm(film);
        });
      });
      updateFilm(film);
    });
  }

  var lightboxLast = null;

  function setupLightbox() {
    var box = document.querySelector(".lightbox");
    if (!box) return { close: function () {}, isOpen: function () { return false; } };
    var img = box.querySelector(".lightbox__img");
    var caption = box.querySelector(".lightbox__caption");

    function open(src, text, trigger) {
      lightboxLast = trigger || document.activeElement;
      img.src = src;
      img.alt = text || "";
      if (caption) caption.textContent = text || "";
      box.hidden = false;
      lockScroll();
      var closeBtn = box.querySelector(".lightbox__close");
      if (closeBtn) closeBtn.focus();
    }

    function close() {
      if (box.hidden) return;
      box.hidden = true;
      img.removeAttribute("src");
      unlockScroll();
      if (lightboxLast && typeof lightboxLast.focus === "function") lightboxLast.focus();
    }

    document.addEventListener("click", function (event) {
      var opener = event.target.closest("[data-full]");
      if (opener) {
        event.preventDefault();
        open(opener.getAttribute("data-full"), opener.getAttribute("data-caption") || "", opener);
        return;
      }
      if (event.target === box || event.target.closest("[data-lightbox-close]")) close();
    });

    return { close: close, isOpen: function () { return !box.hidden; } };
  }

  function applyBooking() {
    var url = normalizeUrl(CONFIG.booking && CONFIG.booking.calendarUrl);
    document.querySelectorAll("[data-booking-calendar]").forEach(function (block) {
      var link = block.querySelector("[data-calendar-link]");
      var shell = block.parentElement.querySelector("[data-form-shell]");
      if (!url) {
        block.hidden = true;
        if (shell) shell.hidden = false;
        return;
      }
      block.hidden = false;
      if (link) {
        link.href = url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
      }
      if (shell) shell.hidden = true;
      var host = block.querySelector("[data-calendar-frame]");
      if (host && !host.querySelector("iframe")) {
        var frame = document.createElement("iframe");
        frame.className = "calendar-frame";
        frame.title = "Tour booking calendar";
        frame.loading = "lazy";
        frame.referrerPolicy = "strict-origin-when-cross-origin";
        frame.src = url;
        host.appendChild(frame);
      }
    });
  }

  function applyMeta() {
    var siteUrl = (CONFIG.siteUrl || "").trim().replace(/\/$/, "");
    if (!siteUrl) return;
    var file = currentFile();
    var path = file === "index.html" ? "/" : "/" + file;
    var url = siteUrl + path;
    var canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = url;
    var ogUrl = document.querySelector('meta[property="og:url"]');
    if (!ogUrl) {
      ogUrl = document.createElement("meta");
      ogUrl.setAttribute("property", "og:url");
      document.head.appendChild(ogUrl);
    }
    ogUrl.setAttribute("content", url);
    var image = siteUrl + "/assets/og-cover.png";
    var ogImage = document.querySelector('meta[property="og:image"]');
    if (ogImage) ogImage.setAttribute("content", image);
  }

  function applyStructuredData() {
    var hours = CONFIG.hours || {};
    document.querySelectorAll('script[type="application/ld+json"]').forEach(function (node) {
      try {
        var data = JSON.parse(node.textContent);
        var nodes = data["@graph"] || [data];
        nodes.forEach(function (item) {
          if (!item || typeof item !== "object") return;
          var types = typeList(item);
          if (types.indexOf("ChildCare") === -1 && types.indexOf("LocalBusiness") === -1) return;
          if (CONFIG.phone) item.telephone = schemaPhone();
          var sameAs = [
            normalizeUrl(CONFIG.social && CONFIG.social.facebook),
            normalizeUrl(CONFIG.social && CONFIG.social.instagram),
          ].filter(Boolean);
          if (sameAs.length) item.sameAs = sameAs;
          if (!CONFIG.emailIsPlaceholder && CONFIG.email) item.email = CONFIG.email;
          if ((CONFIG.siteUrl || "").trim()) {
            item.url = CONFIG.siteUrl.trim().replace(/\/$/, "") + "/";
          }
          if (Array.isArray(hours.schema) && hours.schema.length) {
            item.openingHoursSpecification = hours.schema.map(function (row) {
              return {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: row.days || [],
                opens: row.opens || "",
                closes: row.closes || "",
              };
            });
          }
        });
        node.textContent = JSON.stringify(data);
      } catch (err) {
        /* Leave the authored JSON-LD in place if config cannot extend it. */
      }
    });
  }

  function markCurrentNav() {
    var file = currentFile();
    document.querySelectorAll(".nav-list a").forEach(function (link) {
      var href = link.getAttribute("href");
      if (href === file) link.setAttribute("aria-current", "page");
    });
  }

  var scrollLock = 0;
  var lockedY = 0;

  function lockScroll() {
    if (scrollLock === 0) {
      lockedY = window.scrollY || 0;
      document.body.style.top = "-" + lockedY + "px";
      document.body.classList.add("scroll-lock");
    }
    scrollLock += 1;
  }

  function unlockScroll() {
    scrollLock = Math.max(0, scrollLock - 1);
    if (scrollLock === 0) {
      document.body.classList.remove("scroll-lock");
      document.body.style.top = "";
      window.scrollTo(0, lockedY);
    }
  }

  function focusable(container) {
    return Array.prototype.filter.call(
      container.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'),
      function (el) {
        if (el.closest("[hidden]")) return false;
        return el.getClientRects().length > 0;
      }
    );
  }

  function trapTab(container, event) {
    var nodes = focusable(container);
    if (!nodes.length) return;
    var first = nodes[0];
    var last = nodes[nodes.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  function setupNav() {
    var toggle = document.querySelector(".nav-toggle");
    var nav = document.getElementById("site-nav");
    if (!toggle || !nav) return;
    var label = toggle.querySelector(".sr-only");
    var desktop = window.matchMedia("(min-width: 1100px)");

    function setOpen(open) {
      if (desktop.matches) open = false;
      var wasOpen = nav.classList.contains("is-open");
      if (open === wasOpen) {
        toggle.setAttribute("aria-expanded", "false");
        if (label) label.textContent = "Menu";
        return;
      }
      nav.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      if (label) label.textContent = open ? "Close menu" : "Menu";
      document.body.classList.toggle("nav-open", open);
      if (open) {
        lockScroll();
        var first = nav.querySelector("a, button");
        if (first) first.focus();
      } else {
        unlockScroll();
        toggle.focus();
      }
    }

    toggle.addEventListener("click", function () {
      setOpen(!nav.classList.contains("is-open"));
    });

    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) setOpen(false);
    });

    desktop.addEventListener("change", function () {
      setOpen(false);
    });

    return {
      close: function () {
        setOpen(false);
      },
      isOpen: function () {
        return nav.classList.contains("is-open");
      },
      trap: function (event) {
        if (nav.classList.contains("is-open") && !desktop.matches) trapTab(nav, event);
      },
    };
  }

  function setupTour(navApi) {
    var tour = document.getElementById("schedule-tour");
    if (!tour) return { open: function () {}, close: function () {}, isOpen: function () { return false; } };
    var lastFocus = null;

    function open() {
      if (navApi) navApi.close();
      lastFocus = document.activeElement;
      tour.classList.add("is-overlay");
      tour.setAttribute("role", "dialog");
      tour.setAttribute("aria-modal", "true");
      lockScroll();
      var closeBtn = tour.querySelector("[data-close-tour]");
      window.setTimeout(function () {
        if (closeBtn) closeBtn.focus();
      }, 0);
    }

    function close() {
      if (!tour.classList.contains("is-overlay")) return;
      tour.classList.remove("is-overlay");
      tour.removeAttribute("role");
      tour.removeAttribute("aria-modal");
      unlockScroll();
      if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
    }

    document.addEventListener("click", function (event) {
      var opener = event.target.closest("[data-open-tour]");
      if (!opener) return;
      event.preventDefault();
      open();
    });

    tour.addEventListener("click", function (event) {
      if (event.target === tour) close();
      if (event.target.closest("[data-close-tour]")) close();
      var showForm = event.target.closest("[data-show-tour-form]");
      if (showForm) {
        var shell = tour.querySelector("[data-form-shell]");
        if (shell) {
          shell.hidden = false;
          var field = shell.querySelector("input, select, textarea");
          if (field) field.focus();
        }
      }
    });

    if (location.hash === "#schedule-tour") open();

    return {
      open: open,
      close: close,
      isOpen: function () {
        return tour.classList.contains("is-overlay");
      },
      trap: function (event) {
        if (tour.classList.contains("is-overlay")) trapTab(tour, event);
      },
    };
  }

  function setupAccordion() {
    document.querySelectorAll(".accordion__button").forEach(function (button) {
      button.addEventListener("click", function () {
        var panel = document.getElementById(button.getAttribute("aria-controls"));
        var open = button.getAttribute("aria-expanded") === "true";
        button.setAttribute("aria-expanded", open ? "false" : "true");
        if (panel) panel.hidden = open;
      });
    });
  }

  function setFieldError(input, message) {
    var described = input.getAttribute("aria-describedby");
    var error = described ? document.getElementById(described) : null;
    if (message) {
      input.setAttribute("aria-invalid", "true");
      if (error) {
        error.hidden = false;
        error.textContent = message;
      }
    } else {
      input.removeAttribute("aria-invalid");
      if (error) {
        error.hidden = true;
        error.textContent = "";
      }
    }
  }

  function validateForm(form) {
    var ok = true;
    var firstBad = null;

    function fail(input, message) {
      setFieldError(input, message);
      ok = false;
      if (!firstBad) firstBad = input;
    }

    Array.prototype.forEach.call(form.elements, function (input) {
      if (!input.name || input.type === "hidden" || input.name === "bot-field") return;
      if (input.closest("[hidden]")) return;
      setFieldError(input, "");
      var value = (input.value || "").trim();
      var required = input.hasAttribute("required");

      if (required && !value) {
        fail(input, "This field is required.");
        return;
      }
      if (!value) return;

      if (input.type === "email" || input.name === "email") {
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) fail(input, "Enter a valid email address.");
      }
      if (input.name === "phone") {
        var digits = phoneDigits(value);
        if (digits.length < 10 || digits.length > 11) fail(input, "Enter a 10-digit phone number.");
      }
      if (input.name === "name" && !/[a-z]/i.test(value)) {
        fail(input, "Enter your name.");
      }
      if (input.name === "message" && value.length < 10) {
        fail(input, "Please add a few more words so we know how to help.");
      }
      if (input.name === "preferred-day") {
        var parsed = new Date(value + (value.length === 10 ? "T12:00:00" : ""));
        var today = new Date();
        today.setHours(0, 0, 0, 0);
        if (Number.isNaN(parsed.getTime())) fail(input, "Enter a valid date.");
        else if (parsed < today) fail(input, "Choose today or a future day.");
      }
    });

    var alertBox = form.querySelector("[data-form-alert]");
    if (alertBox) {
      alertBox.hidden = ok;
      alertBox.textContent = ok ? "" : "Please check the highlighted fields.";
    }
    if (firstBad) firstBad.focus();
    return ok;
  }

  function clearFormState(form) {
    Array.prototype.forEach.call(form.elements, function (input) {
      if (input.name) setFieldError(input, "");
    });
    var alertBox = form.querySelector("[data-form-alert]");
    if (alertBox) alertBox.hidden = true;
  }

  async function deliver(form) {
    var endpoint = normalizeUrl(CONFIG.forms && CONFIG.forms.formspreeUrl);
    var data = new FormData(form);
    if (endpoint) {
      var posted = await fetch(endpoint, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (!posted.ok) throw new Error("formspree");
      return "delivered";
    }
    var params = new URLSearchParams();
    data.forEach(function (value, key) {
      params.append(key, value);
    });
    try {
      var netlify = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: params.toString(),
      });
      if (netlify.ok) {
        var text = "";
        try {
          text = await netlify.text();
        } catch (readErr) {
          text = "";
        }
        if (text.indexOf("data-asa-form") !== -1) return "local";
        return "delivered";
      }
    } catch (err) {
      return "local";
    }
    return "local";
  }

  function parentName(form) {
    var input = form.querySelector('[name="name"]');
    var value = input ? input.value.trim() : "";
    return value || "there";
  }

  function showPanel(shell, which, form) {
    var success = shell.querySelector(".form-success");
    var problem = shell.querySelector(".form-problem");
    var phone = CONFIG.phone || "(774) 319-4756";
    var kind = shell.getAttribute("data-form-kind") === "contact" ? "message" : "tour request";
    if (which === "problem") {
      form.hidden = false;
      if (success) success.hidden = true;
      if (problem) {
        var copy = problem.querySelector("[data-problem-copy]");
        if (copy) {
          copy.textContent = "We couldn't send that just now. Please call " + phone + " and we'll help right away.";
        }
        problem.hidden = false;
        problem.focus();
      }
      return;
    }
    form.hidden = true;
    if (problem) problem.hidden = true;
    if (success) {
      var title = success.querySelector("[data-success-title]");
      var body = success.querySelector("[data-success-copy]");
      if (title) title.textContent = "Thank you, " + parentName(form) + ".";
      if (body) {
        body.textContent = which === "delivered"
          ? "Your " + kind + " is on its way to A Step Above Child Care. If you need us sooner, call " + phone + "."
          : "Your " + kind + " is ready. Please call " + phone + " and the center will confirm it with you. When this website is published, the same form is delivered to the center automatically.";
      }
      success.hidden = false;
      success.focus();
    }
  }

  function setupForms() {
    var day = document.getElementById("tour-day");
    if (day) {
      var now = new Date();
      var local = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
      day.min = local.toISOString().slice(0, 10);
    }

    document.querySelectorAll("form[data-asa-form]").forEach(function (form) {
      form.addEventListener("input", function (event) {
        if (event.target && event.target.name) setFieldError(event.target, "");
      });
      form.addEventListener("submit", function (event) {
        event.preventDefault();
        var shell = form.closest("[data-form-shell]");
        if (!validateForm(form)) return;
        var trap = form.querySelector('[name="bot-field"]');
        if (trap && trap.value) {
          showPanel(shell, "delivered", form);
          return;
        }
        var page = form.querySelector('input[name="page"]');
        if (page) page.value = document.title;
        var button = form.querySelector('[type="submit"]');
        var original = button ? button.textContent : "";
        if (button) {
          button.disabled = true;
          button.textContent = "Sending…";
        }
        deliver(form).then(function (mode) {
          showPanel(shell, mode, form);
        }).catch(function () {
          showPanel(shell, "problem", form);
        }).finally(function () {
          if (button) {
            button.disabled = false;
            button.textContent = original;
          }
        });
      });
    });

    document.querySelectorAll("[data-reset-form]").forEach(function (button) {
      button.addEventListener("click", function () {
        var shell = button.closest("[data-form-shell]");
        var form = shell ? shell.querySelector("form") : null;
        if (!form) return;
        form.reset();
        clearFormState(form);
        form.hidden = false;
        var success = shell.querySelector(".form-success");
        var problem = shell.querySelector(".form-problem");
        if (success) success.hidden = true;
        if (problem) problem.hidden = true;
        var first = form.querySelector("input, select, textarea");
        if (first) first.focus();
      });
    });
  }

  function setupYear() {
    var year = String(new Date().getFullYear());
    document.querySelectorAll("[data-year]").forEach(function (el) {
      el.textContent = year;
    });
  }

  function renderStaff() {
    var grid = document.getElementById("staff-grid");
    if (!grid || !CONFIG.staff) return;
    var people = CONFIG.staff.filter(function (person) { return person && person.sample; });
    grid.replaceChildren();
    people.forEach(function (person) {
      var card = document.createElement("article");
      card.className = "staff-card";
      var media = document.createElement("div");
      if (person.photo) {
        var img = document.createElement("img");
        img.className = "staff-card__photo";
        img.src = person.photo;
        img.alt = person.name + ", " + (person.role || "");
        media.appendChild(img);
      } else {
        media.className = "staff-card__placeholder";
        media.textContent = "Photo coming soon";
      }
      var body = document.createElement("div");
      var badge = document.createElement("p");
      badge.className = "staff-card__badge";
      badge.textContent = "Sample profile";
      var name = document.createElement("h3");
      name.textContent = person.name || "";
      var role = document.createElement("p");
      role.className = "staff-card__role";
      role.textContent = person.role || "";
      var about = document.createElement("p");
      about.textContent = person.about || "";
      var tags = document.createElement("div");
      tags.className = "staff-tags";
      (person.favorites || []).forEach(function (fav) {
        var span = document.createElement("span");
        span.textContent = fav;
        tags.appendChild(span);
      });
      var quote = document.createElement("blockquote");
      quote.textContent = person.quote || "";
      body.append(badge, name, role, about, tags, quote);
      card.append(media, body);
      grid.appendChild(card);
    });
  }

  function setupHeader() {
    var header = document.querySelector(".site-header");
    if (!header) return;
    function sync() {
      header.classList.toggle("is-scrolled", window.scrollY > 12);
    }
    sync();
    window.addEventListener("scroll", sync, { passive: true });
  }

  ready(function () {
    setupHeader();
    renderStaff();
    applyPhone();
    applyEmail();
    applyHours();
    applySocial();
    applyPhotos();
    applyBooking();
    applyMeta();
    applyStructuredData();
    markCurrentNav();
    setupYear();
    var navApi = setupNav();
    var tourApi = setupTour(navApi);
    var lightboxApi = setupLightbox();
    setupBlocks();
    setupFilms();
    setupAccordion();
    setupForms();

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        if (lightboxApi && lightboxApi.isOpen()) lightboxApi.close();
        else if (tourApi && tourApi.isOpen()) tourApi.close();
        else if (navApi && navApi.isOpen()) navApi.close();
      }
      if (event.key === "Tab") {
        if (tourApi && tourApi.isOpen()) tourApi.trap(event);
        else if (navApi) navApi.trap(event);
      }
    });

    document.querySelectorAll("[data-social]").forEach(function (el) {
      el.addEventListener("click", function (event) {
        if (!el.getAttribute("href")) event.preventDefault();
      });
    });
  });
})();
