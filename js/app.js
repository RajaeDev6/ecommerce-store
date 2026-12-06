(function () {
  const { $, $$, parseHash } = U;
  const app = $("#app");
  let lastPath = null;

  const routes = {
    "": Views.home,
    shop: Views.shop,
    product: Views.product,
    checkout: Views.checkout,
    order: Views.order,
    wishlist: Views.wishlist,
    help: Views.help,
  };

  function markNav(route) {
    const { parts, query } = route;
    let key = parts[0] === "shop" ? (query.get("cat") || (query.get("sort") === "new" ? "new" : "shop")) : null;
    if (query.get("q") || query.get("sale") || query.get("size") || query.get("color")) key = parts[0] === "shop" && !query.get("cat") ? "shop" : key;
    $$("[data-nav]").forEach((a) => a.classList.toggle("active", a.dataset.nav === key));
    const href = location.hash || "#/";
    $$(".menu-list a").forEach((a) => a.classList.toggle("active", a.getAttribute("href") === href));
  }

  function render() {
    const route = parseHash();
    if (Views.cleanup) { Views.cleanup(); Views.cleanup = null; }
    UI.close(true);
    document.title = "RajStore";
    const view = routes[route.parts[0] || ""] || Views.notFound;
    view(app, route);
    markNav(route);
    const samePage = route.path === lastPath;
    lastPath = route.path;
    if (!samePage) {
      scrollTo({ top: 0, behavior: "instant" });
      app.focus({ preventScroll: true });
    }
  }

  $$("svg[data-i]").forEach((el) => { el.outerHTML = U.icon(el.dataset.i); });
  $("#year").textContent = new Date().getFullYear();
  UI.init();
  addEventListener("hashchange", render);
  render();
})();
