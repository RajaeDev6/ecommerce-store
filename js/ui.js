(function () {
  const { $, $$, esc, money, icon } = U;
  const UI = {};

  UI.price = (p) => p.compareAt
    ? `<span class="price"><span class="now-sale">${money(p.price)}</span><s>${money(p.compareAt)}</s></span>`
    : `<span class="price">${money(p.price)}</span>`;

  UI.colorLabel = (n) => `${n} colour${n === 1 ? "" : "s"}`;

  UI.card = (p, i = 0) => {
    const c = p.colors[0];
    const wished = Store.isWished(p.id);
    const flag = p.compareAt ? `<span class="card-flag sale">${Math.round((1 - p.price / p.compareAt) * 100)}% off</span>` : p.isNew ? `<span class="card-flag">New</span>` : "";
    const sold = p.soldOut[c.name] || [];
    return `
    <article class="card" style="animation-delay:${Math.min(i, 8) * 40}ms">
      <div class="card-media">
        ${Photo.img(c.imgs[0], { alt: `${p.name} in ${c.name}` })}
        ${(c.imgs[1] || (p.colors[1] && p.colors[1].imgs[0])) ? `<div class="alt">${Photo.img(c.imgs[1] || p.colors[1].imgs[0])}</div>` : ""}
        ${flag}
        <button class="round card-fav ${wished ? "on" : ""}" data-wish="${p.id}" aria-pressed="${wished}" aria-label="${wished ? "Remove from" : "Save to"} wishlist">${icon("heart", wished ? "fill" : "regular")}</button>
        <div class="card-quick" role="group" aria-label="Quick add ${esc(p.name)} in ${c.name}">
          <div class="sizes">${p.sizes.map((s) => `<button class="size" data-quick="${p.id}" data-size="${s}" ${sold.includes(s) ? "disabled" : ""} aria-label="Add size ${s}">${s === "One size" ? "Add to bag" : s}</button>`).join("")}</div>
        </div>
      </div>
      <div class="card-info">
        <div class="row"><h3 class="card-name"><a href="#/product/${p.id}">${esc(p.name)}</a></h3>${UI.price(p)}</div>
        <p class="card-sub">${UI.colorLabel(p.colors.length)}</p>
        <div class="dots" aria-hidden="true">${p.colors.map((x) => `<i style="background:${x.hex}"></i>`).join("")}</div>
      </div>
    </article>`;
  };

  /* Overlays: one open at a time, Escape and scrim close, focus returns to the opener */
  let openEl = null, opener = null;
  UI.open = (el) => {
    if (openEl === el) return;
    if (openEl) UI.close(true);
    opener = document.activeElement;
    openEl = el;
    el.classList.add("open");
    el.setAttribute("aria-hidden", "false");
    $(".scrim").classList.add("open");
    document.body.classList.add("locked");
    setTimeout(() => { const f = el.querySelector("[autofocus], input, button"); f && f.focus({ preventScroll: true }); }, 60);
  };
  UI.close = (silent) => {
    if (!openEl) return;
    openEl.classList.remove("open");
    openEl.setAttribute("aria-hidden", "true");
    openEl = null;
    $(".scrim").classList.remove("open");
    document.body.classList.remove("locked");
    if (!silent && opener && opener.focus) opener.focus({ preventScroll: true });
  };
  UI.isOpen = (el) => openEl === el;

  /* Cart drawer */
  UI.renderCart = () => {
    const body = $("#cart .drawer-body"), foot = $("#cart .drawer-foot");
    const n = Store.count();
    $("#cart-title").textContent = n ? `Your bag (${n})` : "Your bag";
    if (!Store.cart.length) {
      body.innerHTML = `<div class="empty">${icon("bag")}<h3>Your bag is empty</h3><p class="muted">Have a look around, the good stuff is one tap away.</p><a class="btn" href="#/shop" data-close>Start shopping</a></div>`;
      foot.hidden = true;
      return;
    }
    foot.hidden = false;
    const sub = Store.subtotal();
    const left = Math.max(0, DATA.FREE_SHIP - sub);
    body.innerHTML = `
      <div class="ship-meter">
        <span>${left ? `You're <b>${money(left)}</b> away from free shipping` : `${icon("check")} <b>Free shipping</b> unlocked on this order`}</span>
        <div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="${DATA.FREE_SHIP}" aria-valuenow="${Math.min(sub, DATA.FREE_SHIP)}" aria-label="Progress to free shipping"><i style="width:${Math.min(100, (sub / DATA.FREE_SHIP) * 100)}%"></i></div>
      </div>
      <ul class="lines">${Store.cart.map(UI.line).join("")}</ul>`;
    const disc = Store.discount();
    foot.innerHTML = `
      <div class="totals">
        <div><span class="muted">Subtotal</span><span>${money(sub)}</span></div>
        ${disc ? `<div><span class="muted">Promo ${esc(Store.promo)}</span><span>-${money(disc)}</span></div>` : ""}
        <div><span class="muted">Shipping</span><span>${left ? "Calculated at checkout" : "Free"}</span></div>
      </div>
      <a class="btn accent block lg" href="#/checkout" data-close>${icon("lock")} Checkout · <span class="num">${money(sub - disc)}</span></a>`;
  };

  UI.line = (l) => {
    const p = DATA.byId(l.id);
    const c = p.colors.find((x) => x.name === l.color) || p.colors[0];
    return `
    <li class="line" data-line="${esc(l.key)}">
      <a class="line-media" href="#/product/${p.id}?color=${encodeURIComponent(c.name)}" data-close tabindex="-1" aria-hidden="true">${Photo.img(c.imgs[0], { w: 200, sizes: "84px" })}</a>
      <div class="line-info">
        <div class="line-top"><a href="#/product/${p.id}?color=${encodeURIComponent(c.name)}" data-close>${esc(p.name)}</a><span class="price">${money(p.price * l.qty)}</span></div>
        <span class="line-sub">${esc(c.name)} · ${l.size === "One size" ? "One size" : "Size " + esc(l.size)}</span>
        <div class="line-actions">
          <div class="qty" role="group" aria-label="Quantity">
            <button type="button" data-dec aria-label="Decrease quantity" ${l.qty <= 1 ? "disabled" : ""}>${icon("minus")}</button>
            <output aria-live="polite">${l.qty}</output>
            <button type="button" data-inc aria-label="Increase quantity" ${l.qty >= 10 ? "disabled" : ""}>${icon("plus")}</button>
          </div>
          <button type="button" class="round" data-remove aria-label="Remove ${esc(p.name)}">${icon("trash")}</button>
        </div>
      </div>
    </li>`;
  };

  function bindCart() {
    $("#cart").addEventListener("click", (e) => {
      const li = e.target.closest("[data-line]");
      if (!li) return;
      const key = li.dataset.line;
      const line = Store.cart.find((l) => l.key === key);
      if (e.target.closest("[data-inc]")) Store.setQty(key, line.qty + 1);
      else if (e.target.closest("[data-dec]")) Store.setQty(key, line.qty - 1);
      else if (e.target.closest("[data-remove]")) {
        li.classList.add("out");
        li.addEventListener("animationend", () => {
          const removed = Store.remove(key);
          if (removed) U.toast("Removed from bag", { icon: "trash", action: "Undo", onAction: () => Store.restore(removed) });
        }, { once: true });
      }
    });
  }

  UI.addToBag = (p, color, size, qty = 1) => {
    Store.add(p.id, color, size, qty);
    U.toast(`${p.name} added to bag`, { icon: "check", action: "View bag", onAction: () => UI.open($("#cart")) });
  };

  /* Search */
  function bindSearch() {
    const panel = $("#search"), input = $("#search-input"), out = $("#search-results");
    const hints = ["Hoodie", "Tee", "Denim", "Cap", "Black", "Tote"];
    const render = () => {
      const q = input.value.trim().toLowerCase();
      if (!q) {
        out.innerHTML = `<p class="small muted">Popular searches</p><div class="search-hints">${hints.map((h) => `<button class="chip" data-hint="${h}">${h}</button>`).join("")}</div>
          <p class="small muted">Trending now</p><div class="grid four">${DATA.products.filter((p) => p.best).slice(0, 4).map(UI.card).join("")}</div>`;
        return;
      }
      const words = q.split(/\s+/);
      const hits = DATA.products.filter((p) => {
        const hay = `${p.name} ${p.cat} ${p.colors.map((c) => c.name).join(" ")}`.toLowerCase();
        return words.every((w) => hay.includes(w));
      });
      out.innerHTML = hits.length
        ? `<p class="small muted">${hits.length} result${hits.length === 1 ? "" : "s"} for "${esc(input.value.trim())}"</p><div class="grid four">${hits.map(UI.card).join("")}</div>`
        : `<div class="empty">${icon("search")}<h3>Nothing for "${esc(input.value.trim())}"</h3><p class="muted">Try a simpler word like hoodie or tee, or browse everything.</p><a class="btn" href="#/shop" data-close>Browse all</a></div>`;
    };
    input.addEventListener("input", U.debounce(render, 120));
    $("#search form").addEventListener("submit", (e) => {
      e.preventDefault();
      const q = input.value.trim();
      UI.close(true);
      location.hash = q ? `#/shop?q=${encodeURIComponent(q)}` : "#/shop";
    });
    out.addEventListener("click", (e) => {
      const h = e.target.closest("[data-hint]");
      if (h) { input.value = h.dataset.hint; render(); input.focus(); }
    });
    UI.openSearch = () => { input.value = ""; render(); UI.open(panel); };
  }

  /* Theme: system by default, override saved */
  UI.setTheme = (t) => {
    if (t === "light" || t === "dark") document.documentElement.dataset.theme = t;
    else delete document.documentElement.dataset.theme;
    try { t === "system" ? localStorage.removeItem("rajstore:theme") : localStorage.setItem("rajstore:theme", t); } catch (e) { /* ignore */ }
    $$("[data-theme-set]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.themeSet === t)));
  };

  /* Size guide */
  UI.openGuide = (p) => {
    const g = DATA.guideFor(p);
    if (!g) return;
    $("#guide .modal-body").innerHTML = `
      <p class="muted">${esc(p.fit)}</p>
      <table class="size-table"><thead><tr>${g.head.map((h) => `<th scope="col">${h}</th>`).join("")}</tr></thead>
      <tbody>${g.rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table>
      <p class="small muted">Measurements are of the garment laid flat, or of your foot for shoes. Between sizes? Go up for a relaxed fit.</p>`;
    UI.open($("#guide"));
  };

  UI.updateCounts = (bump) => {
    const n = Store.count();
    const el = $("#bag-count");
    el.textContent = n || "";
    $("#bag-btn").setAttribute("aria-label", n ? `Bag, ${n} item${n === 1 ? "" : "s"}` : "Bag");
    if (bump) { el.classList.remove("bump"); void el.offsetWidth; el.classList.add("bump"); }
    const w = Store.wish.length;
    $("#wish-count").textContent = w || "";
  };

  UI.init = () => {
    bindCart();
    bindSearch();

    document.addEventListener("click", (e) => {
      const t = e.target;
      if (t.closest("[data-open-cart]")) { e.preventDefault(); UI.open($("#cart")); return; }
      if (t.closest("[data-open-menu]")) { UI.open($("#menu")); return; }
      if (t.closest("[data-open-search]")) { UI.openSearch(); return; }
      if (t.closest("[data-dismiss]") || t.classList.contains("scrim")) { UI.close(); return; }
      if (t.closest("[data-close]")) UI.close(true);
      const wish = t.closest("[data-wish]");
      if (wish) {
        e.preventDefault();
        const p = DATA.byId(wish.dataset.wish);
        const on = Store.toggleWish(p.id);
        U.toast(on ? "Saved to wishlist" : "Removed from wishlist", { icon: "heart" });
        return;
      }
      const quick = t.closest("[data-quick]");
      if (quick) {
        e.preventDefault();
        const p = DATA.byId(quick.dataset.quick);
        UI.addToBag(p, p.colors[0].name, quick.dataset.size);
        return;
      }
      const th = t.closest("[data-theme-set]");
      if (th) UI.setTheme(th.dataset.themeSet);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") UI.close();
      if (e.key === "/" && !/input|textarea|select/i.test(document.activeElement.tagName)) { e.preventDefault(); UI.openSearch(); }
    });

    const header = $(".header");
    const onScroll = () => header.classList.toggle("scrolled", scrollY > 8);
    addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    let saved = "system";
    try { saved = localStorage.getItem("rajstore:theme") || "system"; } catch (e) { /* ignore */ }
    UI.setTheme(saved);

    UI.updateCounts();
    UI.renderCart();
    Store.on((change) => {
      UI.updateCounts(change === "cart:add");
      UI.renderCart();
      if (change === "wish") {
        $$("[data-wish]").forEach((b) => {
          const on = Store.isWished(b.dataset.wish);
          b.classList.toggle("on", on);
          b.setAttribute("aria-pressed", String(on));
          b.setAttribute("aria-label", `${on ? "Remove from" : "Save to"} wishlist`);
          b.innerHTML = icon("heart", on ? "fill" : "regular") + (b.dataset.label ? `<span class="sr-only">${b.dataset.label}</span>` : "");
        });
      }
    });
  };

  window.UI = UI;
})();
