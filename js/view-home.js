(function () {
  const { $, esc, money, icon } = U;

  function home(app) {
    const P = DATA.products;
    const hero = DATA.byId("loopback-hoodie");
    const newIn = P.filter((p) => p.isNew);
    const best = P.filter((p) => p.best).slice(0, 4);
    const cats = [
      { id: "tops", name: "Tops", type: "tee", hex: DATA.colors.Clay },
      { id: "outerwear", name: "Outerwear", type: "coat", hex: DATA.colors.Ink },
      { id: "shoes", name: "Shoes", type: "sneaker", hex: DATA.colors.Sage },
      { id: "accessories", name: "Accessories", type: "beanie", hex: DATA.colors.Lilac },
    ];

    app.innerHTML = `
    <div class="view">
      <section class="hero">
        <div class="wrap">
          <div class="hero-grid">
            <div class="hero-copy">
              <h1 class="display">Everyday clothes, cut well and made to last</h1>
              <p>Heavy cottons, easy shapes and a small palette where everything goes with everything. New autumn pieces just landed.</p>
              <div class="hero-actions">
                <a class="btn accent lg" href="#/shop?sort=new">Shop new in ${icon("arrowR")}</a>
                <a class="btn ghost lg" href="#/shop">Browse everything</a>
              </div>
            </div>
            <a class="hero-media" href="#/product/${hero.id}?color=Lilac" aria-label="${esc(hero.name)} in Lilac, ${money(hero.price)}">
              ${Art.svg(hero.type, DATA.colors.Lilac, "front")}
              <div class="hero-tag">
                <div><strong>${esc(hero.name)}</strong><span>Lilac · ${money(hero.price)}</span></div>
                <span class="round">${icon("arrowR")}</span>
              </div>
            </a>
          </div>
          <div class="perks">
            <div class="perk">${icon("truck")}<div><strong>Free shipping over ${money(DATA.FREE_SHIP).replace(".00", "")}</strong><span>Standard delivery in 3 to 5 days</span></div></div>
            <div class="perk">${icon("return")}<div><strong>30-day returns</strong><span>Free and easy, no questions</span></div></div>
            <div class="perk">${icon("shield")}<div><strong>Secure checkout</strong><span>Card, Apple Pay and Google Pay</span></div></div>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="wrap">
          <div class="section-head">
            <div><h2>New in</h2><p class="muted">Fresh for the colder months</p></div>
            <div class="rail-nav">
              <button class="round filled" data-rail="-1" aria-label="Scroll back">${icon("arrowL")}</button>
              <button class="round filled" data-rail="1" aria-label="Scroll forward">${icon("arrowR")}</button>
            </div>
          </div>
          <div class="rail" id="rail-new">${newIn.map(UI.card).join("")}</div>
        </div>
      </section>

      <section class="section" style="padding-top:0">
        <div class="wrap">
          <div class="section-head"><h2>Shop by category</h2><a class="link" href="#/shop">View all ${icon("arrowR")}</a></div>
          <div class="cats">
            ${cats.map((c) => `<a class="cat" href="#/shop?cat=${c.id}">${Art.svg(c.type, c.hex)}<span class="cat-label">${c.name} ${icon("arrowR")}</span></a>`).join("")}
          </div>
        </div>
      </section>

      <section class="section" style="padding-top:0">
        <div class="wrap">
          <div class="band">
            <div class="band-copy">
              <h2 class="h1">The Loopback set</h2>
              <p>A hoodie and shorts in the same heavy loopback cotton. Wear them together on slow weekends, or split them up all week.</p>
              <a class="btn lg" href="#/shop?q=loopback">Shop the set ${icon("arrowR")}</a>
            </div>
            <div class="band-media">
              ${Art.scene([
                { type: "hoodie", hex: DATA.colors.Lilac, x: 90, y: 40, scale: 1.05 },
                { type: "shorts", hex: DATA.colors.Lilac, x: 380, y: 150, scale: 1.0 },
              ], { bg: "#2A2665", vb: "40 40 760 520" })}
            </div>
          </div>
        </div>
      </section>

      <section class="section" style="padding-top:0">
        <div class="wrap">
          <div class="section-head"><div><h2>Bestsellers</h2><p class="muted">The pieces people come back for</p></div><a class="link" href="#/shop">Shop all ${icon("arrowR")}</a></div>
          <div class="grid four">${best.map(UI.card).join("")}</div>
        </div>
      </section>

      <section class="section" style="padding-bottom:0">
        <div class="wrap newsletter">
          <div><h2>Hear about new drops first</h2><p class="muted" style="margin-top:8px">One short email when something new lands. No spam, unsubscribe any time.</p></div>
          <form id="news" novalidate>
            <label class="field"><span class="sr-only">Email address</span>${icon("user")}<input type="email" name="email" placeholder="you@example.com" autocomplete="email" required></label>
            <button class="btn lg" type="submit">Subscribe</button>
            <p class="err" role="alert"></p>
          </form>
        </div>
      </section>
    </div>`;

    app.querySelectorAll("[data-rail]").forEach((b) => b.addEventListener("click", () => {
      const r = $("#rail-new");
      r.scrollBy({ left: Number(b.dataset.rail) * r.clientWidth * 0.8, behavior: "smooth" });
    }));

    const form = $("#news");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = form.email, err = form.querySelector(".err");
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(input.value.trim())) {
        err.textContent = "That email doesn't look right, check it and try again";
        input.closest(".field").classList.add("invalid");
        input.focus();
        return;
      }
      form.innerHTML = `<p class="ok">${icon("check")} You're on the list, we'll be in touch when something new lands</p>`;
    });
    form.email.addEventListener("input", () => { form.querySelector(".err").textContent = ""; form.email.closest(".field").classList.remove("invalid"); });
  }

  window.Views = window.Views || {};
  window.Views.home = home;
})();
