(function () {
  const { esc, money, icon } = U;

  function wishlist(app) {
    const render = () => {
      const items = Store.wish.map(DATA.byId).filter(Boolean);
      app.innerHTML = `
      <div class="view">
        <div class="wrap page-head"><h1>Wishlist</h1><p class="muted">${items.length ? `${items.length} saved item${items.length === 1 ? "" : "s"}` : ""}</p></div>
        <div class="wrap">
          ${items.length ? `<div class="grid four">${items.map(UI.card).join("")}</div>`
            : `<div class="empty">${icon("heart")}<h2 class="h3">Nothing saved yet</h2><p class="muted">Tap the heart on anything you like and it'll wait for you here.</p><a class="btn" href="#/shop">Browse the shop</a></div>`}
        </div>
      </div>`;
    };
    render();
    Views.cleanup = Store.on((c) => { if (c === "wish") render(); });
  }

  const HELP = {
    shipping: {
      title: "Shipping",
      body: () => `
        <p>Every order is packed within one working day.</p>
        <table class="size-table"><thead><tr><th>Method</th><th>Time</th><th>Cost</th></tr></thead><tbody>
        ${DATA.SHIPPING.map((s) => `<tr><td>${s.name}</td><td>${s.eta}</td><td class="num">${s.id === "standard" ? `${money(s.price)}, free over ${money(DATA.FREE_SHIP).replace(".00", "")}` : money(s.price)}</td></tr>`).join("")}
        </tbody></table>
        <p>You'll get a tracking link by email as soon as your parcel leaves us.</p>`,
    },
    returns: {
      title: "Returns",
      body: () => `
        <p>Changed your mind? Send anything back within 30 days of delivery for a full refund, as long as it's unworn with the tags on.</p>
        <ul><li>Returns are free, use the prepaid label in your parcel</li><li>Refunds land on your original payment method within 5 working days of us receiving it</li><li>Want a different size? Return the first one and place a new order, it's the fastest way</li></ul>`,
    },
    sizing: {
      title: "Size guide",
      body: () => ["apparel", "waist", "shoes"].map((k) => {
        const g = DATA.sizeGuides[k];
        const name = { apparel: "Tops and outerwear", waist: "Trousers", shoes: "Shoes" }[k];
        return `<h2 class="h3">${name}</h2><table class="size-table"><thead><tr>${g.head.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${g.rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
      }).join("") + `<p class="muted">Garments are measured laid flat. Between sizes? Size up for a relaxed fit, or down for a closer one.</p>`,
    },
    care: {
      title: "Care",
      body: () => `
        <p>Look after your clothes and they'll look after you for years.</p>
        <ul><li>Wash cold and inside out, it keeps colour and print fresh</li><li>Skip the tumble dryer where you can, heat shrinks cotton</li><li>Lay knits and fleece flat to dry so they keep their shape</li><li>Brush suede once it's dry, never while wet</li></ul>`,
    },
  };

  function help(app, { parts }) {
    const page = HELP[parts[1]];
    if (!page) return notFound(app);
    app.innerHTML = `
    <div class="view">
      <div class="wrap page-head"><nav class="crumbs" aria-label="Breadcrumb"><a href="#/">Home</a>${icon("caretR")}<span aria-current="page">Help</span></nav><h1>${page.title}</h1></div>
      <div class="wrap"><div class="prose">${page.body()}</div>
        <div class="chips" style="margin-top:32px">${Object.entries(HELP).map(([k, v]) => `<a class="chip ${k === parts[1] ? "on" : ""}" href="#/help/${k}">${v.title}</a>`).join("")}</div>
      </div>
    </div>`;
    document.title = `${page.title} · RajStore`;
  }

  function notFound(app) {
    app.innerHTML = `<div class="view wrap notfound">${icon("package")}<h1>We couldn't find that page</h1><p class="muted">The link might be old, or the item has sold out for good.</p><a class="btn" href="#/shop">Back to the shop</a></div>`;
  }

  Object.assign(window.Views, { wishlist, help, notFound });
})();
