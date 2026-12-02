(function () {
  function hex(value) {
    return typeof value === "string" && /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(value);
  }

  function text(selector, value) {
    var node = document.querySelector(selector);
    if (node && typeof value === "string" && value) node.textContent = value;
  }

  function paint(card, theme) {
    if (!card || !theme) return;
    if (hex(theme.bg)) card.style.background = theme.bg;
    if (hex(theme.ink)) card.style.color = theme.ink;
    if (hex(theme.accent)) card.style.borderTopColor = theme.accent;
  }

  var shop = window.SHOP_CONFIG;
  var studio = window.STUDIO_CONFIG;
  if (shop && shop.brand) {
    text("[data-shop-name]", shop.brand.name);
    text("[data-shop-sub]", shop.brand.subtitle);
    text("[data-shop-blurb]", shop.brand.blurb);
    text("[data-shop-handle]", shop.telegram && shop.telegram.handle);
    paint(document.getElementById("shopCard"), shop.theme);
  }
  if (studio && studio.brand) {
    text("[data-studio-prefix]", studio.brand.prefix);
    text("[data-studio-name]", studio.brand.name);
    text("[data-studio-blurb]", studio.brand.blurb);
    text("[data-studio-handle]", studio.telegram && studio.telegram.handle);
    paint(document.getElementById("studioCard"), studio.theme);
  }
})();
