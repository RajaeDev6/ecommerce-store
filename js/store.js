(function () {
  const KEY = "rajstore:v1";
  const listeners = new Set();
  let state = { cart: [], wish: [], promo: null, orders: [] };

  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    if (saved) state = { ...state, ...saved };
  } catch (e) { /* storage blocked or corrupt, start empty */ }
  state.cart = state.cart.filter((l) => DATA.byId(l.id));

  function save(change) {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* private mode */ }
    listeners.forEach((fn) => fn(change));
  }

  const lineKey = (id, color, size) => `${id}|${color}|${size}`;

  const S = {
    on(fn) { listeners.add(fn); return () => listeners.delete(fn); },
    get cart() { return state.cart; },
    get wish() { return state.wish; },
    get promo() { return state.promo; },

    add(id, color, size, qty = 1) {
      const key = lineKey(id, color, size);
      const line = state.cart.find((l) => l.key === key);
      if (line) line.qty = Math.min(line.qty + qty, 10);
      else state.cart.unshift({ key, id, color, size, qty });
      save("cart:add");
    },
    setQty(key, qty) {
      const line = state.cart.find((l) => l.key === key);
      if (!line) return;
      line.qty = Math.max(1, Math.min(qty, 10));
      save("cart");
    },
    remove(key) {
      const i = state.cart.findIndex((l) => l.key === key);
      if (i < 0) return null;
      const [line] = state.cart.splice(i, 1);
      save("cart");
      return { line, index: i };
    },
    restore({ line, index }) {
      state.cart.splice(index, 0, line);
      save("cart");
    },
    count() { return state.cart.reduce((n, l) => n + l.qty, 0); },
    subtotal() { return state.cart.reduce((n, l) => n + DATA.byId(l.id).price * l.qty, 0); },
    discount() {
      const p = state.promo && DATA.PROMOS[state.promo];
      return p ? Math.round(S.subtotal() * p.pct) / 100 : 0;
    },
    applyPromo(code) {
      const c = code.trim().toUpperCase();
      if (!DATA.PROMOS[c]) return false;
      state.promo = c;
      save("promo");
      return true;
    },
    clearPromo() { state.promo = null; save("promo"); },

    toggleWish(id) {
      const i = state.wish.indexOf(id);
      if (i >= 0) state.wish.splice(i, 1); else state.wish.unshift(id);
      save("wish");
      return i < 0;
    },
    isWished(id) { return state.wish.includes(id); },

    placeOrder(details) {
      const num = "RS" + Date.now().toString().slice(-6);
      const order = { num, date: new Date().toISOString(), lines: state.cart.map((l) => ({ ...l, price: DATA.byId(l.id).price })), ...details };
      state.orders.unshift(order);
      state.orders = state.orders.slice(0, 10);
      state.cart = [];
      state.promo = null;
      save("order");
      return order;
    },
    order(num) { return state.orders.find((o) => o.num === num); },
  };

  window.Store = S;
})();
