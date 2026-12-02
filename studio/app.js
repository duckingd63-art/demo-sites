/* Собирает страницу студии из config.js. */
(function () {
  var cfg = window.STUDIO_CONFIG;

  function isHex(value) {
    return typeof value === "string" && /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/.test(value);
  }

  function applyTheme(theme) {
    var root = document.documentElement;
    Object.keys(theme || {}).forEach(function (key) {
      if (isHex(theme[key])) root.style.setProperty("--" + key, theme[key]);
    });
  }

  if (cfg && cfg.theme) applyTheme(cfg.theme);

  function getPath(obj, path) {
    return String(path).split(".").reduce(function (acc, key) {
      return acc == null ? acc : acc[key];
    }, obj);
  }

  function safeLink(value, fallback) {
    if (typeof value !== "string") return fallback;
    try {
      var url = new URL(value.trim());
      if (url.protocol === "https:" || url.protocol === "http:" || url.protocol === "tel:") return value.trim();
    } catch (error) {
      return fallback;
    }
    return fallback;
  }

  function startLink(base, id) {
    var fallback = "https://t.me/demotgsrvicebot";
    var href = safeLink(base, fallback);
    try {
      var url = new URL(href);
      var safeId = String(id || "").replace(/[^A-Za-z0-9_-]/g, "").slice(0, 64);
      if (safeId) url.searchParams.set("start", safeId);
      return url.toString();
    } catch (error) {
      return fallback;
    }
  }

  function money(value, from) {
    var formatted = new Intl.NumberFormat("ru-RU").format(value) + "\u00a0₽";
    return from ? "от\u00a0" + formatted : formatted;
  }

  function xml(value) {
    return String(value).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" }[ch];
    });
  }

  function face(skin, ink) {
    return (
      '<path d="M128 158h22M176 158h22" stroke="' + ink + '" stroke-width="3" stroke-linecap="round"/>' +
      '<path d="M160 168v16" stroke="' + skin + '" stroke-width="3" stroke-linecap="round" opacity="0.55"/>' +
      '<path d="M146 206c8 7 22 7 30 0" fill="none" stroke="' + ink + '" stroke-width="2.4" stroke-linecap="round"/>'
    );
  }

  function portraitArtem() {
    var skin = "#e2b48f";
    var skinDeep = "#c9926c";
    var hair = "#241c18";
    return (
      '<rect width="320" height="400" fill="#e6d3bf"/>' +
      '<circle cx="166" cy="156" r="118" fill="#d9c3a8"/>' +
      '<path d="M8 400c18-110 70-150 152-150s140 42 156 150H8z" fill="#243028"/>' +
      '<path d="M118 268h84l-14 52h-56z" fill="#1a1916"/>' +
      '<rect x="138" y="220" width="46" height="58" rx="20" fill="' + skin + '"/>' +
      '<ellipse cx="104" cy="176" rx="12" ry="16" fill="' + skinDeep + '"/>' +
      '<ellipse cx="216" cy="176" rx="12" ry="16" fill="' + skinDeep + '"/>' +
      '<ellipse cx="160" cy="164" rx="58" ry="70" fill="' + skin + '"/>' +
      '<path d="M106 150c6-64 40-92 80-90 50 2 80 42 74 90-20-30-48-42-80-38-26 4-54 16-74 38z" fill="' + hair + '"/>' +
      '<path d="M116 198c6 46 36 66 58 68 26 2 54-16 62-60-18 16-40 24-60 22-20-2-42-12-60-30z" fill="' + hair + '"/>' +
      face(skinDeep, "#5a3a2c")
    );
  }

  function portraitMira() {
    var skin = "#d9a07c";
    var skinDeep = "#c48462";
    var hair = "#3a2a24";
    return (
      '<rect width="320" height="400" fill="#f1e4db"/>' +
      '<circle cx="160" cy="150" r="116" fill="#e6d5cb"/>' +
      '<ellipse cx="160" cy="186" rx="92" ry="112" fill="' + hair + '"/>' +
      '<path d="M-4 410c24-120 74-160 164-160s146 42 160 160H-4z" fill="#f7f1ea"/>' +
      '<rect x="138" y="214" width="44" height="64" rx="18" fill="' + skin + '"/>' +
      '<ellipse cx="160" cy="160" rx="56" ry="68" fill="' + skin + '"/>' +
      '<path d="M102 154c10-24 34-42 60-44 30-2 56 14 68 40-22 16-44 8-60 2-20-6-46-2-68 2z" fill="' + hair + '"/>' +
      '<circle cx="222" cy="188" r="7" fill="none" stroke="#b08a4f" stroke-width="2.5"/>' +
      '<path d="M146 250h30" stroke="#e7d5c8" stroke-width="3" stroke-linecap="round"/>' +
      face(skinDeep, "#6a3d32")
    );
  }

  function portraitGleb() {
    var skin = "#a86b4a";
    var skinDeep = "#8d573c";
    var hair = "#140f0d";
    return (
      '<rect width="320" height="400" fill="#2a2420"/>' +
      '<circle cx="160" cy="148" r="114" fill="#3a322c"/>' +
      '<ellipse cx="160" cy="156" rx="80" ry="92" fill="' + hair + '"/>' +
      '<circle cx="196" cy="74" r="28" fill="' + hair + '"/>' +
      '<circle cx="214" cy="66" r="8" fill="#3a322c"/>' +
      '<path d="M4 408c22-116 72-154 156-154s140 40 160 154H4z" fill="#161311"/>' +
      '<rect x="140" y="214" width="42" height="60" rx="18" fill="' + skin + '"/>' +
      '<ellipse cx="160" cy="164" rx="54" ry="66" fill="' + skin + '"/>' +
      '<path d="M112 146c8-36 28-52 50-54 8 10 14 28 8 48-22-8-40-4-58 6z" fill="' + hair + '"/>' +
      '<circle cx="214" cy="176" r="5" fill="#d2b07a"/>' +
      '<path d="M146 232c12 12 30 12 42 0" fill="none" stroke="#d2b07a" stroke-width="2" stroke-linecap="round"/>' +
      face(skinDeep, "#3d2418")
    );
  }

  function portraitSVG(master) {
    var kind = master.portrait;
    var inner = portraitArtem();
    if (kind === "mira") inner = portraitMira();
    if (kind === "gleb") inner = portraitGleb();
    var label = xml(master.name + ", " + master.role + ". Иллюстрация для демо");
    return '<svg viewBox="0 0 320 400" role="img" aria-label="' + label + '">' + inner + "</svg>";
  }

  function applyText() {
    document.querySelectorAll("[data-text]").forEach(function (node) {
      var value = getPath(cfg, node.getAttribute("data-text"));
      if (typeof value === "string") node.textContent = value;
    });
    document.querySelectorAll("[data-href]").forEach(function (node) {
      var value = getPath(cfg, node.getAttribute("data-href"));
      var next = safeLink(value, node.getAttribute("href"));
      if (next) node.setAttribute("href", next);
    });
    if (cfg.brand && cfg.brand.metaTitle) document.title = cfg.brand.metaTitle;
    var description = document.querySelector('meta[name="description"]');
    if (description && cfg.brand && cfg.brand.metaDescription) {
      description.setAttribute("content", cfg.brand.metaDescription);
    }
    var year = document.getElementById("year");
    if (year) year.textContent = String(new Date().getFullYear());
  }

  function renderServices() {
    var host = document.getElementById("serviceList");
    if (!host || !cfg.services) return;
    host.replaceChildren();
    var label = (cfg.telegram && cfg.telegram.serviceLabel) || "Записать";
    (cfg.services.items || []).forEach(function (service) {
      var row = document.createElement("article");
      row.className = "service";
      var main = document.createElement("div");
      main.className = "service-main";
      var cat = document.createElement("p");
      cat.className = "service-cat";
      cat.textContent = service.category;
      var title = document.createElement("h3");
      title.textContent = service.name;
      var detail = document.createElement("p");
      detail.className = "service-detail";
      detail.textContent = service.detail || "";
      main.append(cat, title, detail);
      var time = document.createElement("p");
      time.className = "service-time";
      time.textContent = service.duration;
      var price = document.createElement("p");
      price.className = "service-price";
      price.textContent = money(service.price, service.priceFrom);
      var link = document.createElement("a");
      link.className = "service-link";
      link.href = startLink(cfg.telegram && cfg.telegram.url, "svc_" + service.id);
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = label;
      link.setAttribute("aria-label", label + ": " + service.name);
      row.append(main, time, price, link);
      host.append(row);
    });
  }

  function renderMasters() {
    var host = document.getElementById("masterList");
    if (!host || !cfg.masters) return;
    host.replaceChildren();
    var label = (cfg.telegram && cfg.telegram.masterLabel) || "К мастеру";
    (cfg.masters.items || []).forEach(function (master) {
      var card = document.createElement("article");
      card.className = "master-card";
      var frame = document.createElement("div");
      frame.className = "portrait";
      frame.innerHTML = portraitSVG(master);
      var title = document.createElement("h3");
      title.textContent = master.name;
      var role = document.createElement("p");
      role.className = "master-role";
      role.textContent = master.role;
      var exp = document.createElement("p");
      exp.className = "master-exp";
      exp.textContent = master.experience || "";
      var bio = document.createElement("p");
      bio.className = "master-bio";
      bio.textContent = master.bio || "";
      var link = document.createElement("a");
      link.className = "btn-line";
      link.href = startLink(cfg.telegram && cfg.telegram.url, "master_" + master.id);
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = label;
      link.setAttribute("aria-label", label + ": " + master.name);
      card.append(frame, title, role, exp, bio, link);
      host.append(card);
    });
  }

  function renderSteps() {
    var host = document.getElementById("steps");
    if (!host || !cfg.booking) return;
    host.replaceChildren();
    (cfg.booking.steps || []).forEach(function (step) {
      var li = document.createElement("li");
      li.className = "step";
      var n = document.createElement("p");
      n.className = "step-n";
      n.textContent = step.n;
      var title = document.createElement("h3");
      title.textContent = step.title;
      var text = document.createElement("p");
      text.textContent = step.text;
      li.append(n, title, text);
      host.append(li);
    });
  }

  function renderReviews() {
    var host = document.getElementById("reviewList");
    if (!host || !cfg.reviews) return;
    host.replaceChildren();
    var badge = cfg.reviews.badge || "Вымышленный отзыв";
    (cfg.reviews.items || []).forEach(function (item) {
      var card = document.createElement("article");
      card.className = "review";
      var mark = document.createElement("p");
      mark.className = "fictional";
      mark.textContent = badge;
      var quote = document.createElement("blockquote");
      quote.className = "quote";
      quote.textContent = item.quote;
      var who = document.createElement("p");
      who.className = "who";
      var name = document.createElement("strong");
      name.textContent = item.name;
      who.append(name, document.createTextNode(" · " + (item.context || "")));
      card.append(mark, quote, who);
      host.append(card);
    });
  }

  function renderFacts() {
    var host = document.getElementById("facts");
    if (!host || !cfg.contacts) return;
    host.replaceChildren();
    [
      ["Адрес", cfg.contacts.address],
      ["Метро", cfg.contacts.metro],
    ].forEach(function (row) {
      if (!row[1]) return;
      var wrap = document.createElement("div");
      var dt = document.createElement("dt");
      dt.textContent = row[0];
      var dd = document.createElement("dd");
      dd.textContent = row[1];
      wrap.append(dt, dd);
      host.append(wrap);
    });
    if (cfg.contacts.phone) {
      var phone = document.createElement("div");
      var dt = document.createElement("dt");
      dt.textContent = "Телефон";
      var dd = document.createElement("dd");
      var link = document.createElement("a");
      link.href = safeLink(cfg.contacts.phoneHref, "tel:+74950001234");
      link.textContent = cfg.contacts.phone;
      dd.append(link);
      phone.append(dt, dd);
      host.append(phone);
    }
    if (cfg.contacts.hours && cfg.contacts.hours.length) {
      var hours = document.createElement("div");
      var dtHours = document.createElement("dt");
      dtHours.textContent = "Часы";
      var ddHours = document.createElement("dd");
      cfg.contacts.hours.forEach(function (line) {
        var p = document.createElement("p");
        p.className = "hours-line";
        p.textContent = line.label + " · " + line.value;
        ddHours.append(p);
      });
      hours.append(dtHours, ddHours);
      host.append(hours);
    }
  }

  function renderFaq() {
    var host = document.getElementById("faqList");
    if (!host || !cfg.faq) return;
    host.replaceChildren();
    (cfg.faq.items || []).forEach(function (item, index) {
      var details = document.createElement("details");
      if (index === 0) details.open = true;
      var summary = document.createElement("summary");
      summary.textContent = item.q;
      var answer = document.createElement("p");
      answer.textContent = item.a;
      details.append(summary, answer);
      host.append(details);
    });
  }

  function syncFloat() {
    var hero = document.querySelector(".hero");
    var floatBtn = document.querySelector(".float-tg");
    if (!hero || !floatBtn) return;
    var narrow = window.matchMedia("(max-width: 800px)").matches;
    var rect = hero.getBoundingClientRect();
    var heroFillsScreen = rect.bottom > 140 && rect.top < window.innerHeight * 0.7;
    floatBtn.classList.toggle("is-tucked", narrow && heroFillsScreen);
  }

  function showError(message) {
    var box = document.getElementById("pageError");
    if (!box) return;
    box.hidden = false;
    box.textContent = message;
  }

  function render() {
    if (!cfg) {
      showError("Не найден studio/config.js. Рядом со страницей должен лежать этот файл.");
      return;
    }
    try {
      applyText();
      renderServices();
      renderMasters();
      renderSteps();
      renderReviews();
      renderFacts();
      renderFaq();
      syncFloat();
      window.addEventListener("scroll", syncFloat, { passive: true });
      window.addEventListener("resize", syncFloat);
      if (window.siteMotion) window.siteMotion.refresh();
    } catch (error) {
      showError("Не удалось собрать страницу. Проверьте запятые и кавычки в config.js.");
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", render);
  else render();
})();
