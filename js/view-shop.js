(function () {
  const { $, $$, esc, icon } = U;

  const SORTS = [
    ["featured", "Featured"], ["new", "Newest"], ["price-asc", "Price, low to high"], ["price-desc", "Price, high to low"],
  ];
  const PRICES = [["", "Any price"], ["under50", "Under $50"], ["50-100", "$50 to $100"], ["over100", "Over $100"]];
  const ALL_SIZES = ["XS", "S", "M", "L", "XL", "XXL", "28", "30", "32", "34", "36", "7", "8", "9", "10", "11", "12", "One size"];

  function readState(query) {
    const list = (k) => (query.get(k) || "").split(",").filter(Boolean);
    return {
      cat: query.get("cat") || "", sort: query.get("sort") || "featured", q: query.get("q") || "",
      sale: query.get("sale") === "1", price: query.get("price") || "", sizes: list("size"), colors: list("color"),
    };
  }

  function toHash(st) {
    const q = new URLSearchParams();
    if (st.cat) q.set("cat", st.cat);
    if (st.q) q.set("q", st.q);
    if (st.sale) q.set("sale", "1");
    if (st.sort !== "featured") q.set("sort", st.sort);
    if (st.price) q.set("price", st.price);
    if (st.sizes.length) q.set("size", st.sizes.join(","));
    if (st.colors.length) q.set("color", st.colors.join(","));
    const s = q.toString();
    return "#/shop" + (s ? "?" + s : "");
  }

  function filter(st) {
    const words = st.q.toLowerCase().split(/\s+/).filter(Boolean);
    let list = DATA.products.filter((p) => {
      if (st.cat && p.cat !== st.cat) return false;
      if (st.sale && !p.compareAt) return false;
      if (st.price === "under50" && p.price >= 50) return false;
      if (st.price === "50-100" && (p.price < 50 || p.price > 100)) return false;
      if (st.price === "over100" && p.price <= 100) return false;
      if (st.sizes.length && !p.sizes.some((s) => st.sizes.includes(s))) return false;
      if (st.colors.length && !p.colors.some((c) => st.colors.includes(c.name))) return false;
      if (words.length) {
        const hay = `${p.name} ${p.cat} ${p.type} ${p.desc} ${p.details.join(" ")} ${p.colors.map((c) => c.name).join(" ")}`.toLowerCase();
        if (!words.every((w) => hay.includes(w))) return false;
      }
      return true;
    });
    const by = {
      featured: (a, b) => (b.best - a.best) || (b.isNew - a.isNew),
      new: (a, b) => (b.isNew - a.isNew) || (b.best - a.best),
      "price-asc": (a, b) => a.price - b.price,
      "price-desc": (a, b) => b.price - a.price,
    }[st.sort] || (() => 0);
    return list.slice().sort(by);
  }

  /* When a colour filter is on, show that colour first on each card */
  function cardFor(p, i, st) {
    if (!st.colors.length) return UI.card(p, i);
    const first = p.colors.find((c) => st.colors.includes(c.name));
    const reordered = { ...p, colors: [first, ...p.colors.filter((c) => c !== first)] };
    return UI.card(reordered, i);
  }

  function ensureDrawer() {
    let d = $("#filters");
    if (d) return d;
    d = document.createElement("aside");
    d.className = "drawer right";
    d.id = "filters";
    d.setAttribute("role", "dialog");
    d.setAttribute("aria-modal", "true");
    d.setAttribute("aria-labelledby", "filters-title");
    d.setAttribute("aria-hidden", "true");
    d.innerHTML = `
      <div class="drawer-head"><h2 class="h3" id="filters-title">Filter</h2><button class="round" data-dismiss aria-label="Close filters">${icon("x")}</button></div>
      <div class="drawer-body"><div class="filters"></div></div>
      <div class="drawer-foot"><div style="display:flex;gap:8px"><button class="btn ghost" data-clear style="flex:none">Clear all</button><button class="btn block" data-dismiss data-show>Show results</button></div></div>`;
    document.body.appendChild(d);
    return d;
  }

  function shop(app, { query }) {
    const st = readState(query);
    const drawer = ensureDrawer();
    const catName = (DATA.categories.find((c) => c.id === st.cat) || {}).name;
    const title = st.q ? `Results for "${esc(st.q)}"` : st.sale ? "Sale" : st.sort === "new" && !st.cat ? "New in" : catName || "Shop all";

    app.innerHTML = `
    <div class="view">
      <div class="wrap page-head">
        <nav class="crumbs" aria-label="Breadcrumb"><a href="#/">Home</a>${icon("caretR")}<a href="#/shop">Shop</a>${catName ? `${icon("caretR")}<span aria-current="page">${catName}</span>` : ""}</nav>
        <h1>${title}</h1>
      </div>
      <div class="toolbar">
        <div class="wrap">
          <div class="chips" role="group" aria-label="Category">
            <a class="chip ${!st.cat && !st.sale ? "on" : ""}" href="${toHash({ ...st, cat: "", sale: false })}">All</a>
            ${DATA.categories.map((c) => `<a class="chip ${st.cat === c.id ? "on" : ""}" href="${toHash({ ...st, cat: c.id, sale: false })}">${c.name}</a>`).join("")}
            <a class="chip ${st.sale ? "on" : ""}" href="${toHash({ ...st, cat: "", sale: true })}">Sale</a>
          </div>
          <div class="toolbar-row">
            <span class="result-count" id="result-count" aria-live="polite"></span>
            <div class="right">
              <button class="btn ghost sm filter-btn" id="open-filters">${icon("sliders")} Filter<span class="count" id="filter-count"></span></button>
              <label class="sr-only" for="sort">Sort by</label>
              <select class="plain" id="sort">${SORTS.map(([v, l]) => `<option value="${v}" ${st.sort === v ? "selected" : ""}>${l}</option>`).join("")}</select>
            </div>
          </div>
          <div class="active-filters" id="active-filters"></div>
        </div>
      </div>
      <div class="wrap"><div class="grid four" id="grid"></div></div>
    </div>`;

    function commit() {
      history.replaceState(null, "", toHash(st));
      const a = document.activeElement;
      const keep = a && drawer.contains(a) && (a.dataset.fSize ? `[data-f-size="${a.dataset.fSize}"]` : a.dataset.fColor ? `[data-f-color="${a.dataset.fColor}"]` : a.name === "price" ? `input[value="${a.value}"]` : null);
      renderResults();
      renderFilters();
      if (keep) { const el = $(keep, drawer); el && el.focus(); }
    }

    function renderResults() {
      const list = filter(st);
      $("#result-count").textContent = `${list.length} item${list.length === 1 ? "" : "s"}`;
      const n = st.sizes.length + st.colors.length + (st.price ? 1 : 0);
      $("#filter-count").textContent = n || "";
      $("#grid").innerHTML = list.length
        ? list.map((p, i) => cardFor(p, i, st)).join("")
        : `<div class="empty" style="grid-column:1/-1">${icon("search")}<h3>Nothing matches those filters</h3><p class="muted">Try removing a filter or two, or browse the full range.</p><a class="btn" href="#/shop">Clear filters</a></div>`;
      const chips = [
        ...st.sizes.map((s) => [`Size ${s}`, () => (st.sizes = st.sizes.filter((x) => x !== s))]),
        ...st.colors.map((c) => [c, () => (st.colors = st.colors.filter((x) => x !== c))]),
        ...(st.price ? [[PRICES.find((p) => p[0] === st.price)[1], () => (st.price = "")]] : []),
        ...(st.q ? [[`"${st.q}"`, () => (st.q = "")]] : []),
      ];
      const host = $("#active-filters");
      host.hidden = !chips.length;
      host.innerHTML = chips.map(([l], i) => `<button class="chip" data-chip="${i}" aria-label="Remove filter ${esc(l)}">${esc(l)} ${icon("x")}</button>`).join("");
      host.onclick = (e) => {
        const b = e.target.closest("[data-chip]");
        if (!b) return;
        const hadQuery = !!st.q;
        chips[Number(b.dataset.chip)][1]();
        if (hadQuery && !st.q) { location.hash = toHash(st); return; }
        commit();
      };
      $("[data-show]", drawer).textContent = `Show ${list.length} item${list.length === 1 ? "" : "s"}`;
    }

    function renderFilters() {
      const pool = DATA.products.filter((p) => !st.cat || p.cat === st.cat);
      const sizes = ALL_SIZES.filter((s) => pool.some((p) => p.sizes.includes(s)));
      const colors = Object.keys(DATA.colors).filter((c) => pool.some((p) => p.colors.some((x) => x.name === c)));
      $(".filters", drawer).innerHTML = `
        <div><h3>Size</h3><div class="sizes" role="group" aria-label="Size">${sizes.map((s) => `<button class="size" role="checkbox" aria-checked="${st.sizes.includes(s)}" data-f-size="${s}">${s === "One size" ? "One" : s}</button>`).join("")}</div></div>
        <div><h3>Colour</h3><div class="swatches" role="group" aria-label="Colour">${colors.map((c) => `<button class="swatch" role="checkbox" aria-checked="${st.colors.includes(c)}" data-f-color="${c}" aria-label="${c}" title="${c}"><span style="background:${DATA.colors[c]}"></span></button>`).join("")}</div></div>
        <div><h3>Price</h3><div class="price-opts" role="radiogroup" aria-label="Price">${PRICES.map(([v, l]) => `<label class="radio"><input type="radio" name="price" value="${v}" ${st.price === v ? "checked" : ""}>${l}</label>`).join("")}</div></div>`;
    }

    drawer.onclick = (e) => {
      const s = e.target.closest("[data-f-size]"), c = e.target.closest("[data-f-color]");
      if (s) { const v = s.dataset.fSize; st.sizes = st.sizes.includes(v) ? st.sizes.filter((x) => x !== v) : [...st.sizes, v]; commit(); }
      if (c) { const v = c.dataset.fColor; st.colors = st.colors.includes(v) ? st.colors.filter((x) => x !== v) : [...st.colors, v]; commit(); }
      if (e.target.closest("[data-clear]")) { st.sizes = []; st.colors = []; st.price = ""; commit(); }
    };
    drawer.onchange = (e) => { if (e.target.name === "price") { st.price = e.target.value; commit(); } };

    $("#open-filters").addEventListener("click", () => UI.open(drawer));
    $("#sort").addEventListener("change", (e) => { st.sort = e.target.value; commit(); });

    renderResults();
    renderFilters();
  }

  window.Views.shop = shop;
})();
