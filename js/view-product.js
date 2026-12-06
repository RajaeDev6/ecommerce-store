(function () {
  const { $, $$, esc, money, icon } = U;

  function product(app, { parts, query }) {
    const p = DATA.byId(parts[1]);
    if (!p) return Views.notFound(app);

    const sel = {
      color: (p.colors.find((c) => c.name === query.get("color")) || p.colors[0]).name,
      size: p.sizes.length === 1 ? p.sizes[0] : null,
      qty: 1,
      img: 0,
    };
    const guide = DATA.guideFor(p);
    const cat = DATA.categories.find((c) => c.id === p.cat);
    const related = DATA.products.filter((x) => x.id !== p.id && x.cat === p.cat).slice(0, 4);
    if (related.length < 4) related.push(...DATA.products.filter((x) => x.id !== p.id && !related.includes(x) && x.best).slice(0, 4 - related.length));

    app.innerHTML = `
    <div class="view">
      <div class="wrap page-head" style="padding-bottom:8px">
        <nav class="crumbs" aria-label="Breadcrumb"><a href="#/">Home</a>${icon("caretR")}<a href="#/shop?cat=${cat.id}">${cat.name}</a>${icon("caretR")}<span aria-current="page">${esc(p.name)}</span></nav>
      </div>
      <div class="wrap pdp">
        <div class="gallery">
          <div class="gallery-thumbs" role="tablist" aria-label="Product images"></div>
          <div class="gallery-main">
            <div class="gallery-track" id="track" tabindex="0" aria-label="Product images, swipe to see more"></div>
            <div class="gallery-dots" aria-hidden="true"></div>
          </div>
        </div>

        <div class="pdp-info">
          <div class="pdp-title">
            <h1>${esc(p.name)}</h1>
            ${UI.price(p)}
          </div>
          <p class="pdp-desc">${esc(p.desc)}</p>

          <div class="opt">
            <div class="opt-head"><span><b>Colour</b> <span class="muted" id="color-name">${sel.color}</span></span></div>
            <div class="swatches" role="radiogroup" aria-label="Colour">
              ${p.colors.map((c) => `<button class="swatch" role="radio" aria-checked="${c.name === sel.color}" data-color="${c.name}" aria-label="${c.name}" title="${c.name}"><span style="background:${c.hex}"></span></button>`).join("")}
            </div>
          </div>

          ${p.sizes.length > 1 ? `
          <div class="opt">
            <div class="opt-head"><span><b>Size</b> <span class="muted" id="size-name">Pick a size</span></span>${guide ? `<button type="button" id="open-guide">${icon("ruler")} Size guide</button>` : ""}</div>
            <div class="sizes" role="radiogroup" aria-label="Size" id="sizes"></div>
            <p class="err" id="size-err" role="alert" hidden>Pick a size first</p>
            <p class="stock-note" id="stock"></p>
          </div>` : `<p class="stock-note"><i></i>${esc(p.fit)}</p>`}

          <div class="buy">
            <div class="qty lg" role="group" aria-label="Quantity">
              <button type="button" id="dec" aria-label="Decrease quantity" disabled>${icon("minus")}</button>
              <output id="qty" aria-live="polite">1</output>
              <button type="button" id="inc" aria-label="Increase quantity">${icon("plus")}</button>
            </div>
            <button class="btn accent lg" id="add">${icon("bag")} Add to bag</button>
            <button class="round ${Store.isWished(p.id) ? "on" : ""}" data-wish="${p.id}" aria-pressed="${Store.isWished(p.id)}" aria-label="${Store.isWished(p.id) ? "Remove from" : "Save to"} wishlist">${icon("heart", Store.isWished(p.id) ? "fill" : "regular")}</button>
          </div>

          <div class="assure">
            <div>${icon("truck")} ${p.price >= DATA.FREE_SHIP ? "Ships free, arrives in 3 to 5 days" : `Free shipping on orders over ${money(DATA.FREE_SHIP).replace(".00", "")}`}</div>
            <div>${icon("return")} Free returns within 30 days</div>
          </div>

          <div class="acc">
            <details open><summary>Details ${icon("plus")}</summary><div class="acc-body"><ul>${p.details.map((d) => `<li>${esc(d)}</li>`).join("")}</ul></div></details>
            <details><summary>Size and fit ${icon("plus")}</summary><div class="acc-body"><p>${esc(p.fit)}</p></div></details>
            <details><summary>Care ${icon("plus")}</summary><div class="acc-body"><p>${esc(p.care)}</p></div></details>
            <details><summary>Shipping and returns ${icon("plus")}</summary><div class="acc-body"><p>Standard shipping is ${money(6)} and takes 3 to 5 working days, free over ${money(DATA.FREE_SHIP).replace(".00", "")}. Express is ${money(14)}. Send anything back within 30 days for a full refund.</p></div></details>
          </div>
        </div>
      </div>

      <section class="section">
        <div class="wrap">
          <div class="section-head"><h2>You might also like</h2></div>
          <div class="grid four">${related.map(UI.card).join("")}</div>
        </div>
      </section>

      <div class="sticky-buy" id="sticky-buy" aria-hidden="true">
        <div class="meta"><strong>${esc(p.name)}</strong><span id="sticky-sub"></span></div>
        <button class="btn accent" id="sticky-add" tabindex="-1">Add to bag</button>
      </div>
    </div>`;

    const color = () => p.colors.find((c) => c.name === sel.color);
    /* Every photo of the colour, plus a close-up crop of the first */
    const shots = () => [...color().imgs.map((id) => ({ id })), { id: color().imgs[0], zoom: true }];
    const soldOut = () => p.soldOut[sel.color] || [];
    const low = () => p.low[sel.color] || [];

    function renderGallery() {
      const label = `${p.name} in ${sel.color}`;
      const views = shots();
      if (sel.img >= views.length) sel.img = 0;
      $("#track").innerHTML = views.map((v, i) => `<div class="${v.zoom ? "zoom" : ""}">${Photo.img(v.id, { w: 900, sizes: "(min-width: 900px) 50vw, 100vw", alt: `${label}, ${v.zoom ? "close-up" : "photo " + (i + 1)}`, eager: i === 0 })}</div>`).join("");
      $(".gallery-thumbs").innerHTML = views.map((v, i) => `<button role="tab" aria-selected="${i === sel.img}" class="${i === sel.img ? "on" : ""} ${v.zoom ? "zoom" : ""}" data-img="${i}" aria-label="${v.zoom ? "Close-up" : "Photo " + (i + 1)}">${Photo.img(v.id, { w: 160, sizes: "72px" })}</button>`).join("");
      $(".gallery-dots").innerHTML = views.map((_, i) => `<button class="${i === sel.img ? "on" : ""}" data-img="${i}" tabindex="-1"></button>`).join("");
      const track = $("#track");
      track.scrollTo({ left: sel.img * track.clientWidth, behavior: "instant" });
    }

    function markImg() {
      $$("[data-img]").forEach((b) => {
        const on = Number(b.dataset.img) === sel.img;
        b.classList.toggle("on", on);
        if (b.getAttribute("role") === "tab") b.setAttribute("aria-selected", String(on));
      });
    }

    function renderSizes() {
      const box = $("#sizes");
      if (!box) return;
      if (sel.size && soldOut().includes(sel.size)) sel.size = null;
      box.innerHTML = p.sizes.map((s) => {
        const out = soldOut().includes(s);
        return `<button class="size" role="radio" aria-checked="${sel.size === s}" data-size="${s}" ${out ? `disabled aria-label="${s}, sold out"` : ""}>${s}</button>`;
      }).join("");
      $("#size-name").textContent = sel.size ? sel.size : "Pick a size";
      const stock = $("#stock");
      if (sel.size && low().includes(sel.size)) { stock.className = "stock-note low"; stock.innerHTML = `<i></i>Only a few left in ${sel.size}`; }
      else if (sel.size) { stock.className = "stock-note"; stock.innerHTML = `<i></i>In stock, ready to ship`; }
      else if (soldOut().length) { stock.className = "stock-note"; stock.innerHTML = `<span class="faint">Crossed out sizes are sold out in ${sel.color}</span>`; }
      else stock.innerHTML = "";
      $("#sticky-sub").textContent = `${sel.color}${sel.size ? " · " + sel.size : ""} · ${money(p.price)}`;
    }

    function add() {
      if (!sel.size) {
        const err = $("#size-err");
        err.hidden = false;
        $("#sizes").scrollIntoView({ behavior: "smooth", block: "center" });
        const first = $("#sizes .size:not([disabled])");
        first && first.focus({ preventScroll: true });
        return;
      }
      UI.addToBag(p, sel.color, sel.size, sel.qty);
      const btn = $("#add");
      btn.innerHTML = `${icon("check")} Added`;
      clearTimeout(add.t);
      add.t = setTimeout(() => { btn.innerHTML = `${icon("bag")} Add to bag`; }, 1600);
    }

    app.querySelector(".swatches").addEventListener("click", (e) => {
      const b = e.target.closest("[data-color]");
      if (!b) return;
      sel.color = b.dataset.color;
      $$("[data-color]").forEach((x) => x.setAttribute("aria-checked", String(x === b)));
      $("#color-name").textContent = sel.color;
      history.replaceState(null, "", `#/product/${p.id}?color=${encodeURIComponent(sel.color)}`);
      renderGallery();
      renderSizes();
    });

    const sizes = $("#sizes");
    if (sizes) sizes.addEventListener("click", (e) => {
      const b = e.target.closest("[data-size]");
      if (!b || b.disabled) return;
      sel.size = b.dataset.size;
      $("#size-err").hidden = true;
      renderSizes();
      const again = $(`#sizes [data-size="${sel.size}"]`);
      again && again.focus();
    });

    app.querySelector(".gallery").addEventListener("click", (e) => {
      const b = e.target.closest("[data-img]");
      if (!b) return;
      sel.img = Number(b.dataset.img);
      $("#track").scrollTo({ left: sel.img * $("#track").clientWidth, behavior: "smooth" });
      markImg();
    });
    $("#track").addEventListener("scroll", U.debounce(() => {
      const t = $("#track");
      const i = Math.round(t.scrollLeft / t.clientWidth);
      if (i !== sel.img) { sel.img = i; markImg(); }
    }, 60), { passive: true });

    const setQty = (n) => {
      sel.qty = Math.max(1, Math.min(10, n));
      $("#qty").textContent = sel.qty;
      $("#dec").disabled = sel.qty <= 1;
      $("#inc").disabled = sel.qty >= 10;
    };
    $("#dec").addEventListener("click", () => setQty(sel.qty - 1));
    $("#inc").addEventListener("click", () => setQty(sel.qty + 1));
    $("#add").addEventListener("click", add);
    $("#sticky-add").addEventListener("click", add);
    const g = $("#open-guide");
    if (g) g.addEventListener("click", () => UI.openGuide(p));

    const sticky = $("#sticky-buy");
    const io = new IntersectionObserver(([en]) => {
      const show = !en.isIntersecting && en.boundingClientRect.top < 0;
      sticky.classList.toggle("show", show);
      sticky.setAttribute("aria-hidden", String(!show));
      $("#sticky-add").tabIndex = show ? 0 : -1;
    });
    io.observe($(".buy"));
    Views.cleanup = () => io.disconnect();

    document.title = `${p.name} · RajStore`;
    renderGallery();
    renderSizes();
  }

  window.Views.product = product;
})();
