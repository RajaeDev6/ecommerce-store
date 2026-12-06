(function () {
  const { $, $$, esc, money, icon } = U;

  const COUNTRIES = ["United States", "Canada", "United Kingdom", "Jamaica", "Trinidad and Tobago", "Barbados", "India", "Australia"];

  const field = (name, label, { type = "text", auto = "", ph = "", optional = false, mode = "", max = "" } = {}) => `
    <div class="form-row">
      <label for="f-${name}">${label}${optional ? ' <span class="faint">(optional)</span>' : ""}</label>
      <div class="field"><input id="f-${name}" name="${name}" type="${type}" ${auto ? `autocomplete="${auto}"` : ""} ${ph ? `placeholder="${ph}"` : ""} ${mode ? `inputmode="${mode}"` : ""} ${max ? `maxlength="${max}"` : ""} ${optional ? "" : "required"}></div>
      <p class="err" id="e-${name}"></p>
    </div>`;

  const luhn = (n) => {
    let sum = 0;
    n.split("").reverse().forEach((d, i) => { let x = Number(d); if (i % 2) { x *= 2; if (x > 9) x -= 9; } sum += x; });
    return sum % 10 === 0;
  };

  const RULES = {
    email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) || "Enter an email like name@example.com",
    first: (v) => !!v || "Add your first name",
    last: (v) => !!v || "Add your last name",
    address: (v) => v.length > 4 || "Add your street address",
    city: (v) => !!v || "Add your town or city",
    zip: (v) => /^[A-Za-z0-9 -]{3,10}$/.test(v) || "Check your postcode",
    card: (v) => { const d = v.replace(/\s/g, ""); return (/^\d{13,19}$/.test(d) && luhn(d)) || "That card number doesn't look right, check the digits"; },
    exp: (v) => {
      const m = v.match(/^(\d{2})\s*\/\s*(\d{2})$/);
      if (!m || +m[1] < 1 || +m[1] > 12) return "Use MM/YY, like 08/28";
      const now = new Date(), y = 2000 + +m[2];
      return (y > now.getFullYear() || (y === now.getFullYear() && +m[1] >= now.getMonth() + 1)) || "This card has expired";
    },
    cvc: (v) => /^\d{3,4}$/.test(v) || "3 or 4 digits on the back",
    name: (v) => !!v || "Add the name on the card",
  };

  function totals(ship) {
    const sub = Store.subtotal(), disc = Store.discount();
    const method = DATA.SHIPPING.find((s) => s.id === ship) || DATA.SHIPPING[0];
    const shipCost = method.id === "standard" && sub >= DATA.FREE_SHIP ? 0 : method.price;
    return { sub, disc, ship: shipCost, method, total: sub - disc + shipCost };
  }

  UI.totalsHTML = (t) => `
    <div class="totals">
      <div><span class="muted">Subtotal</span><span>${money(t.sub)}</span></div>
      ${t.disc ? `<div><span class="muted">Discount</span><span>-${money(t.disc)}</span></div>` : ""}
      <div><span class="muted">Shipping, ${esc(t.method.name.toLowerCase())}</span><span>${t.ship ? money(t.ship) : "Free"}</span></div>
      <div class="grand"><span>Total</span><span>${money(t.total)}</span></div>
    </div>`;

  UI.sumLines = (lines) => lines.map((l) => {
    const p = DATA.byId(l.id);
    const c = p.colors.find((x) => x.name === l.color) || p.colors[0];
    return `<div class="sum-line"><div class="line-media">${Photo.img(c.imgs[0], { w: 120, sizes: "56px" })}<span class="qty-badge">${l.qty}</span></div><div><strong>${esc(p.name)}</strong><span class="muted">${esc(c.name)} · ${esc(l.size)}</span></div><span class="price">${money((l.price || p.price) * l.qty)}</span></div>`;
  }).join("");

  function checkout(app) {
    if (!Store.cart.length) {
      app.innerHTML = `<div class="view wrap"><div class="empty">${icon("bag")}<h1 class="h2">Your bag is empty</h1><p class="muted">Add a few things you like, then come back here to check out.</p><a class="btn" href="#/shop">Start shopping</a></div></div>`;
      return;
    }
    let ship = "standard";

    app.innerHTML = `
    <div class="view">
      <div class="wrap page-head"><nav class="crumbs" aria-label="Breadcrumb"><a href="#/">Home</a>${icon("caretR")}<button type="button" class="link-plain" data-open-cart>Bag</button>${icon("caretR")}<span aria-current="page">Checkout</span></nav><h1>Checkout</h1></div>
      <div class="wrap checkout">
        <form id="co" novalidate>
          <section class="co-section">
            <h2><span class="step">1</span>Contact</h2>
            ${field("email", "Email", { type: "email", auto: "email", ph: "you@example.com" })}
          </section>
          <section class="co-section">
            <h2><span class="step">2</span>Delivery</h2>
            <div class="form-grid two">${field("first", "First name", { auto: "given-name" })}${field("last", "Last name", { auto: "family-name" })}</div>
            ${field("address", "Address", { auto: "address-line1", ph: "Street and house number" })}
            ${field("apt", "Apartment, suite", { auto: "address-line2", optional: true })}
            <div class="form-grid two">${field("city", "Town or city", { auto: "address-level2" })}${field("zip", "Postcode", { auto: "postal-code" })}</div>
            <div class="form-row"><label for="f-country">Country</label><div class="field"><select id="f-country" name="country" autocomplete="country-name">${COUNTRIES.map((c) => `<option>${c}</option>`).join("")}</select></div></div>
            <div class="ship-opts" role="radiogroup" aria-label="Shipping method">
              ${DATA.SHIPPING.map((s, i) => `<label class="ship-opt"><input type="radio" name="ship" value="${s.id}" ${i === 0 ? "checked" : ""}><span class="grow"><strong>${s.name}</strong><span>${s.eta}</span></span><b class="num" data-ship-price="${s.id}"></b></label>`).join("")}
            </div>
          </section>
          <section class="co-section">
            <h2><span class="step">3</span>Payment</h2>
            <p class="demo-note">${icon("lock")}<span>This is a demo store, so nothing is charged and card details never leave this page. Try card 4242 4242 4242 4242 with any future date, and code RAJ10 for 10% off.</span></p>
            ${field("card", "Card number", { auto: "cc-number", mode: "numeric", ph: "1234 1234 1234 1234", max: "23" })}
            <div class="form-grid two">${field("exp", "Expiry", { auto: "cc-exp", mode: "numeric", ph: "MM/YY", max: "5" })}${field("cvc", "Security code", { auto: "cc-csc", mode: "numeric", ph: "123", max: "4" })}</div>
            ${field("name", "Name on card", { auto: "cc-name" })}
            <button class="btn accent block lg" type="submit" id="pay">${icon("lock")} Pay <span class="num" id="pay-total"></span></button>
          </section>
        </form>

        <aside class="summary" aria-label="Order summary">
          <h2 class="h3">Order summary</h2>
          <div class="sum-lines">${UI.sumLines(Store.cart)}</div>
          <form class="promo" id="promo" novalidate>
            <label class="field"><span class="sr-only">Promo code</span><input name="code" placeholder="Promo code" autocomplete="off" value="${esc(Store.promo || "")}"></label>
            <button class="btn ghost" type="submit">${Store.promo ? "Remove" : "Apply"}</button>
          </form>
          <p class="promo-msg small" id="promo-msg" aria-live="polite"></p>
          <div id="co-totals"></div>
        </aside>
      </div>
    </div>`;

    const form = $("#co");

    function refresh() {
      const t = totals(ship);
      $("#co-totals").innerHTML = UI.totalsHTML(t);
      $("#pay-total").textContent = money(t.total);
      DATA.SHIPPING.forEach((s) => {
        const free = s.id === "standard" && t.sub >= DATA.FREE_SHIP;
        $(`[data-ship-price="${s.id}"]`).textContent = free ? "Free" : money(s.price);
      });
    }

    function check(name) {
      const input = form.elements[name];
      if (!input || !RULES[name]) return true;
      const res = RULES[name](input.value.trim());
      const ok = res === true;
      input.closest(".field").classList.toggle("invalid", !ok);
      input.setAttribute("aria-invalid", String(!ok));
      input.setAttribute("aria-describedby", `e-${name}`);
      $(`#e-${name}`).textContent = ok ? "" : res;
      return ok;
    }

    form.addEventListener("change", (e) => { if (e.target.name === "ship") { ship = e.target.value; refresh(); } });
    form.addEventListener("focusout", (e) => { if (e.target.value) check(e.target.name); });
    form.addEventListener("input", (e) => {
      const t = e.target;
      if (t.name === "card") t.value = t.value.replace(/\D/g, "").slice(0, 19).replace(/(\d{4})(?=\d)/g, "$1 ");
      if (t.name === "exp") {
        let d = t.value.replace(/\D/g, "").slice(0, 4);
        if (d.length >= 3) d = d.slice(0, 2) + "/" + d.slice(2);
        t.value = d;
      }
      if (t.name === "cvc") t.value = t.value.replace(/\D/g, "").slice(0, 4);
      if (t.closest(".field").classList.contains("invalid")) check(t.name);
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const bad = Object.keys(RULES).filter((n) => !check(n));
      if (bad.length) {
        form.elements[bad[0]].focus();
        U.toast("A few details need fixing, they're marked in red", { icon: "x" });
        return;
      }
      const btn = $("#pay");
      btn.disabled = true;
      btn.textContent = "Placing order";
      const t = totals(ship);
      const f = form.elements;
      setTimeout(() => {
        const order = Store.placeOrder({
          email: f.email.value.trim(), first: f.first.value.trim(), last: f.last.value.trim(),
          address: [f.address.value.trim(), f.apt.value.trim(), f.city.value.trim(), f.zip.value.trim(), f.country.value].filter(Boolean).join(", "),
          ship: t.method.id, totals: { sub: t.sub, disc: t.disc, ship: t.ship, total: t.total },
          card: f.card.value.replace(/\s/g, "").slice(-4),
        });
        location.hash = `#/order/${order.num}`;
      }, 900);
    });

    $("#promo").addEventListener("submit", (e) => {
      e.preventDefault();
      const msg = $("#promo-msg"), btn = e.target.querySelector("button"), input = e.target.code;
      if (Store.promo) {
        Store.clearPromo();
        input.value = "";
        btn.textContent = "Apply";
        msg.textContent = "Code removed";
        msg.style.color = "var(--muted)";
      } else if (Store.applyPromo(input.value)) {
        btn.textContent = "Remove";
        msg.textContent = `${DATA.PROMOS[Store.promo].label} applied`;
        msg.style.color = "var(--success)";
      } else {
        msg.textContent = input.value.trim() ? "That code isn't valid, check the spelling and try again" : "Enter a code first";
        msg.style.color = "var(--error)";
      }
      refresh();
    });

    const unsub = Store.on((change) => {
      if (change === "order") return;
      if (!Store.cart.length) { checkout(app); return; }
      $(".sum-lines").innerHTML = UI.sumLines(Store.cart);
      refresh();
    });
    Views.cleanup = unsub;
    refresh();
  }

  function order(app, { parts }) {
    const o = Store.order(parts[1]);
    if (!o) return Views.notFound(app);
    const method = DATA.SHIPPING.find((s) => s.id === o.ship) || DATA.SHIPPING[0];
    app.innerHTML = `
    <div class="view wrap">
      <div class="done">
        <div class="done-check">${icon("check")}</div>
        <h1>Thanks ${esc(o.first)}, your order is in</h1>
        <p class="muted">Order <b class="num">${esc(o.num)}</b>. We'll send updates to ${esc(o.email)}, ${esc(method.name.toLowerCase())} delivery takes ${esc(method.eta)}.</p>
        <div class="summary">
          <div class="sum-lines">${UI.sumLines(o.lines)}</div>
          ${UI.totalsHTML({ ...o.totals, method })}
          <div class="small"><b>Delivering to</b><p class="muted">${esc(o.first)} ${esc(o.last)}, ${esc(o.address)}</p></div>
          <div class="small"><b>Paid with</b><p class="muted">Card ending in <span class="num">${esc(o.card)}</span></p></div>
        </div>
        <a class="btn lg" href="#/shop">Keep shopping</a>
      </div>
    </div>`;
  }

  window.Views.checkout = checkout;
  window.Views.order = order;
})();
