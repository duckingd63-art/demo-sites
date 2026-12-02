/* Собирает страницу шоурума из config.js. */
(function () {
  var cfg = window.SHOP_CONFIG;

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
    var trimmed = value.trim();
    try {
      var url = new URL(trimmed);
      if (url.protocol === "https:" || url.protocol === "http:" || url.protocol === "tel:") return trimmed;
    } catch (error) {
      return fallback;
    }
    return fallback;
  }

  function startLink(base, id) {
    var fallback = "https://t.me/demotgappbot";
    var href = safeLink(base, fallback);
    try {
      var url = new URL(href);
      if (url.protocol !== "https:" && url.protocol !== "http:") return fallback;
      var safeId = String(id || "").replace(/[^A-Za-z0-9_-]/g, "").slice(0, 64);
      if (safeId) url.searchParams.set("start", safeId);
      return url.toString();
    } catch (error) {
      return fallback;
    }
  }

  function money(value) {
    return new Intl.NumberFormat("ru-RU").format(value) + "\u00a0₽";
  }

  function pluralModels(count) {
    var n10 = count % 10;
    var n100 = count % 100;
    var word = "моделей";
    if (n10 === 1 && n100 !== 11) word = "модель";
    else if (n10 >= 2 && n10 <= 4 && (n100 < 12 || n100 > 14)) word = "модели";
    return count + " " + word;
  }

  function color(palette, key, fallback) {
    var value = palette && palette[key];
    return isHex(value) ? value : fallback;
  }

  function xml(value) {
    return String(value).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" }[ch];
    });
  }

  function shoePalette(product) {
    var c = product.colors || {};
    return {
      upper: color(c, "upper", "#c4623a"),
      sole: color(c, "sole", "#2a2420"),
      mid: color(c, "mid", "#f4efe6"),
      accent: color(c, "accent", "#f0d7b0"),
      heel: color(c, "heel", "#8a3d24"),
      tongue: color(c, "tongue", "#b85a34"),
      toe: color(c, "toe", "#9a4630"),
      lace: color(c, "lace", "#f7f3ea"),
      collar: color(c, "collar", "#6d301c"),
      detail: color(c, "detail", "#3a2418"),
      stage: color(c, "stage", "#f3d2c3"),
    };
  }

  function laceRows(c, rows) {
    return (
      '<g fill="none" stroke="' + c.lace + '" stroke-width="5" stroke-linecap="round">' +
      rows
        .map(function (row) {
          return '<path d="M' + row[0] + " " + row[1] + " H" + row[2] + '"/>';
        })
        .join("") +
      "</g>"
    );
  }

  function runnerInner(c, lugged) {
    var lugs = "";
    if (lugged) {
      for (var i = 0; i < 9; i += 1) {
        lugs += '<rect x="' + (86 + i * 60) + '" y="236" width="30" height="18" rx="4" fill="' + c.sole + '"/>';
      }
    }
    return (
      '<ellipse cx="360" cy="286" rx="250" ry="10" fill="' + c.detail + '" opacity="0.12"/>' +
      lugs +
      '<rect x="58" y="214" width="590" height="36" rx="16" fill="' + c.sole + '"/>' +
      '<rect x="74" y="188" width="556" height="32" rx="10" fill="' + c.mid + '"/>' +
      '<rect x="74" y="200" width="556" height="10" fill="' + c.accent + '"/>' +
      '<path fill="' + c.upper + '" d="M108 196 V132 Q108 104 150 104 H196 L214 78 Q248 58 286 80 L312 108 L392 116 Q500 128 560 168 Q600 196 572 196 Z"/>' +
      '<path fill="' + c.heel + '" d="M108 196 V132 Q108 104 150 104 V150 Q128 160 120 196 Z"/>' +
      '<path fill="' + c.tongue + '" d="M196 112 L220 76 Q256 64 284 88 L300 116 Z"/>' +
      '<path fill="' + c.toe + '" d="M500 132 Q555 150 578 180 Q596 200 560 196 L470 196 Q478 160 500 132 Z"/>' +
      '<path d="M478 140 Q468 168 476 196" fill="none" stroke="' + c.detail + '" stroke-width="3"/>' +
      '<path fill="' + c.heel + '" d="M156 92 c14-16 34-6 32 10 v8 h-24 c-8 0-12-6-8-12z"/>' +
      laceRows(c, [[230, 104, 318], [224, 122, 330], [220, 140, 338]])
    );
  }

  function courtInner(c) {
    return (
      '<ellipse cx="350" cy="246" rx="230" ry="9" fill="' + c.detail + '" opacity="0.1"/>' +
      '<rect x="80" y="196" width="540" height="24" rx="10" fill="' + c.sole + '"/>' +
      '<rect x="92" y="178" width="516" height="22" rx="6" fill="' + c.mid + '"/>' +
      '<path fill="' + c.upper + '" d="M120 184 V140 Q120 116 156 116 H210 L226 96 Q258 82 290 100 L308 120 L400 124 Q490 132 540 162 Q568 180 548 184 Z"/>' +
      '<path fill="' + c.toe + '" d="M470 128 Q530 142 552 168 Q566 184 536 184 H450 Q456 152 470 128 Z"/>' +
      '<path fill="' + c.heel + '" d="M120 184 V140 Q120 116 156 116 V146 Q136 154 128 184 Z"/>' +
      '<path fill="' + c.accent + '" d="M150 166 H530 V184 H150 Z"/>' +
      laceRows(c, [[236, 112, 320], [230, 128, 332], [226, 144, 340]])
    );
  }

  function hightopInner(c) {
    return (
      '<ellipse cx="360" cy="328" rx="240" ry="10" fill="' + c.detail + '" opacity="0.12"/>' +
      '<rect x="70" y="262" width="570" height="34" rx="14" fill="' + c.sole + '"/>' +
      '<rect x="84" y="236" width="540" height="32" rx="10" fill="' + c.mid + '"/>' +
      '<path fill="' + c.upper + '" d="M118 244 V108 Q118 78 164 78 H230 L246 96 L300 104 L390 116 Q500 136 560 180 Q602 214 574 244 Z"/>' +
      '<path fill="' + c.heel + '" d="M118 244 V108 Q118 78 164 78 V140 Q140 150 132 244 Z"/>' +
      '<circle cx="176" cy="150" r="20" fill="' + c.accent + '"/>' +
      '<circle cx="176" cy="150" r="9" fill="' + c.heel + '"/>' +
      '<path fill="' + c.accent + '" d="M140 186 h64 v12 h-64z"/>' +
      '<path fill="' + c.toe + '" d="M480 140 Q545 164 578 206 Q598 234 560 244 H470 Q478 186 480 140 Z"/>' +
      laceRows(c, [[250, 128, 340], [246, 148, 356], [242, 168, 368], [240, 188, 376]])
    );
  }

  function shoeSVG(product) {
    var c = shoePalette(product);
    var kind = product.silhouette;
    var viewBox = "0 0 720 310";
    var inner = runnerInner(c, false);
    if (kind === "court") {
      viewBox = "0 0 720 280";
      inner = courtInner(c);
    } else if (kind === "hightop") {
      viewBox = "0 0 720 360";
      inner = hightopInner(c);
    } else if (kind === "trail") {
      viewBox = "0 0 720 320";
      inner = runnerInner(c, true);
    }
    var label = xml(product.name || "Кроссовки");
    return '<svg viewBox="' + viewBox + '" role="img" aria-label="' + label + '">' + inner + "</svg>";
  }

  function icon(name) {
    var paths = {
      bag: "M6 8h12l-1 12H7L6 8zm3-2a3 3 0 0 1 6 0H9z",
      pin: "M12 22s7-7.2 7-12a7 7 0 1 0-14 0c0 4.8 7 12 7 12zm0-9.2A2.8 2.8 0 1 1 12 7a2.8 2.8 0 0 1 0 5.8z",
      box: "M3 8l9-4 9 4-9 4-9-4zm0 2.2V18l9 4 9-4v-7.8l-9 4-9-4z",
    };
    return (
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="' +
      (paths[name] || paths.bag) +
      '"/></svg>'
    );
  }

  var current = "all";

  function categoryLabel(id) {
    var found = (cfg.categories || []).find(function (cat) {
      return cat.id === id;
    });
    return found ? found.label : id;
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

  function renderHero() {
    var points = document.getElementById("heroPoints");
    if (points) {
      points.replaceChildren();
      (cfg.hero.points || []).forEach(function (text) {
        var li = document.createElement("li");
        li.textContent = text;
        points.append(li);
      });
    }
    var stage = document.getElementById("heroStage");
    if (!stage || !cfg.products || !cfg.products.length) return;
    var product =
      cfg.products.find(function (item) {
        return item.id === cfg.hero.featuredId;
      }) || cfg.products[0];
    var colors = shoePalette(product);
    stage.style.background = colors.stage;
    stage.replaceChildren();
    var media = document.createElement("div");
    media.className = "hero-shoe";
    media.innerHTML = shoeSVG(product);
    var caption = document.createElement("div");
    caption.className = "hero-caption";
    var cat = document.createElement("p");
    cat.className = "hero-caption-cat";
    cat.textContent = categoryLabel(product.category);
    var name = document.createElement("p");
    name.className = "hero-caption-name";
    name.textContent = product.name;
    var price = document.createElement("p");
    price.className = "hero-price";
    var now = document.createElement("span");
    now.className = "price-now";
    now.textContent = money(product.price);
    price.append(now);
    if (typeof product.oldPrice === "number" && product.oldPrice > product.price) {
      var old = document.createElement("span");
      old.className = "price-old";
      old.textContent = money(product.oldPrice);
      price.append(old);
    }
    var link = document.createElement("a");
    link.className = "btn btn-primary shine";
    var cta = (cfg.hero && cfg.hero.featuredCta) || "Хочу эту пару";
    link.href = startLink(cfg.telegram && cfg.telegram.url, product.id);
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = cta;
    link.setAttribute("aria-label", cta + ": " + product.name);
    caption.append(cat, name, price, link);
    stage.append(media, caption);
  }

  function syncFilters() {
    document.querySelectorAll("#filters .chip").forEach(function (button) {
      button.setAttribute("aria-pressed", button.dataset.category === current ? "true" : "false");
    });
  }

  function renderFilters() {
    var host = document.getElementById("filters");
    if (!host) return;
    host.replaceChildren();
    (cfg.categories || []).forEach(function (cat) {
      var button = document.createElement("button");
      button.type = "button";
      button.className = "chip";
      button.dataset.category = cat.id;
      button.textContent = cat.label;
      button.setAttribute("aria-pressed", cat.id === current ? "true" : "false");
      host.append(button);
    });
    if (!host.dataset.bound) {
      host.dataset.bound = "1";
      var grid = document.getElementById("catalogGrid");
      if (grid) {
        grid.addEventListener("click", function (event) {
          var chip = event.target.closest(".size");
          if (!chip || !grid.contains(chip)) return;
          var group = chip.parentElement;
          var wasOn = chip.classList.contains("is-on");
          group.querySelectorAll(".size").forEach(function (el) {
            el.classList.remove("is-on");
            el.setAttribute("aria-pressed", "false");
          });
          if (!wasOn) {
            chip.classList.add("is-on");
            chip.setAttribute("aria-pressed", "true");
          }
        });
      }
      host.addEventListener("click", function (event) {
        var button = event.target.closest("button[data-category]");
        if (!button) return;
        current = button.dataset.category;
        syncFilters();
        renderProducts();
      });
    }
  }

  function renderProducts() {
    var grid = document.getElementById("catalogGrid");
    var empty = document.getElementById("catalogEmpty");
    var count = document.getElementById("catalogCount");
    var status = document.getElementById("catalogStatus");
    if (!grid) return;
    var items = (cfg.products || []).filter(function (product) {
      return current === "all" || product.category === current;
    });
    grid.replaceChildren();
    var cta = (cfg.catalog && cfg.catalog.cta) || "Хочу эту пару";
    items.forEach(function (product) {
      var card = document.createElement("article");
      card.className = "card";
      card.dataset.model = product.id;
      var stage = document.createElement("div");
      stage.className = "stage";
      stage.style.background = shoePalette(product).stage;
      stage.innerHTML = shoeSVG(product);
      if (product.badge) {
        var badge = document.createElement("p");
        badge.className = "badge";
        badge.textContent = product.badge;
        stage.append(badge);
      }
      var body = document.createElement("div");
      body.className = "card-body";
      var cat = document.createElement("p");
      cat.className = "card-cat";
      cat.textContent = categoryLabel(product.category);
      var title = document.createElement("h3");
      title.textContent = product.name;
      var note = document.createElement("p");
      note.className = "card-note";
      note.textContent = product.note || "";
      var price = document.createElement("p");
      price.className = "price";
      var now = document.createElement("span");
      now.className = "price-now";
      now.textContent = money(product.price);
      price.append(now);
      if (typeof product.oldPrice === "number" && product.oldPrice > product.price) {
        var old = document.createElement("span");
        old.className = "price-old";
        old.textContent = money(product.oldPrice);
        price.append(old);
      }
      var sizes = document.createElement("div");
      sizes.className = "sizes";
      sizes.setAttribute("role", "group");
      sizes.setAttribute("aria-label", "Размеры в наличии");
      if (product.sizes && product.sizes.length) {
        var label = document.createElement("span");
        label.className = "sizes-label";
        label.textContent = "EU";
        sizes.append(label);
        product.sizes.forEach(function (size) {
          var chip = document.createElement("button");
          chip.type = "button";
          chip.className = "size";
          chip.textContent = String(size);
          chip.setAttribute("aria-pressed", "false");
          sizes.append(chip);
        });
      }
      var link = document.createElement("a");
      link.className = "btn btn-primary btn-block";
      link.href = startLink(cfg.telegram && cfg.telegram.url, product.id);
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = cta;
      link.setAttribute("aria-label", cta + ": " + product.name);
      body.append(cat, title, note, price, sizes, link);
      card.append(stage, body);
      grid.append(card);
    });
    if (empty) empty.hidden = items.length !== 0;
    var phrase = pluralModels(items.length);
    if (count) {
      count.dataset.countTo = String(items.length);
      var head = count.closest(".section-head");
      var revealed = head && head.classList.contains("is-in");
      if (count.dataset.counted === "1" || revealed || document.documentElement.classList.contains("rm")) {
        count.dataset.countToken = "done";
        count.dataset.counted = "1";
        count.textContent = phrase;
      } else {
        count.textContent = pluralModels(0);
      }
    }
    if (status) status.textContent = "Показано: " + categoryLabel(current) + ", " + phrase;
    if (window.siteMotion) window.siteMotion.refresh();
  }

  function renderDelivery() {
    var host = document.getElementById("deliveryCards");
    if (!host || !cfg.delivery) return;
    host.replaceChildren();
    (cfg.delivery.items || []).forEach(function (item) {
      var card = document.createElement("article");
      card.className = "info-card";
      var bubble = document.createElement("div");
      bubble.className = "icon-bubble";
      bubble.innerHTML = icon(item.icon);
      var title = document.createElement("h3");
      title.textContent = item.title;
      var text = document.createElement("p");
      text.textContent = item.text;
      card.append(bubble, title, text);
      host.append(card);
    });
  }

  function renderFacts() {
    var host = document.getElementById("facts");
    if (!host || !cfg.contacts) return;
    host.replaceChildren();
    var rows = [
      ["Адрес", cfg.contacts.address],
      ["Метро", cfg.contacts.metro],
    ];
    rows.forEach(function (row) {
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
      link.href = safeLink(cfg.contacts.phoneHref, "tel:+74950001212");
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

  function animateCount(el, to) {
    var token = String(Date.now()) + Math.random();
    el.dataset.countToken = token;
    if (document.documentElement.classList.contains("rm")) {
      el.textContent = pluralModels(to);
      return;
    }
    var start = performance.now();
    function frame(now) {
      if (el.dataset.countToken !== token) return;
      var t = Math.min(1, (now - start) / 640);
      var eased = 1 - Math.pow(1 - t, 3);
      el.textContent = pluralModels(Math.round(to * eased));
      if (t < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  if (window.siteMotion) {
    window.siteMotion.onReveal = function (el) {
      var counter = el.querySelector("[data-count-to]");
      if (!counter || counter.dataset.counted === "1") return;
      counter.dataset.counted = "1";
      animateCount(counter, Number(counter.dataset.countTo) || 0);
    };
  }

  function render() {
    if (!cfg) {
      showError("Не найден shop/config.js. Рядом со страницей должен лежать этот файл.");
      return;
    }
    try {
      applyText();
      renderHero();
      renderFilters();
      renderProducts();
      renderDelivery();
      renderFacts();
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
