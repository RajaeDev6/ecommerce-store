(function () {
  const U = {};

  U.$ = (sel, root = document) => root.querySelector(sel);
  U.$$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  U.esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const fmt = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
  U.money = (n) => fmt.format(n);

  U.icon = (name, weight = "regular", label) => {
    const paths = (window.ICONS[name] || {})[weight] || "";
    const a11y = label ? `role="img" aria-label="${U.esc(label)}"` : 'aria-hidden="true"';
    return `<svg class="icon" viewBox="0 0 256 256" ${a11y}>${paths}</svg>`;
  };

  U.mix = (a, b, t) => {
    const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
    const [x, y] = [p(a), p(b)];
    return "#" + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, "0")).join("");
  };
  U.isDark = (hex) => {
    const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
    return (r * 299 + g * 587 + b * 114) / 1000 < 110;
  };

  U.debounce = (fn, ms) => {
    let t;
    return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), ms); };
  };

  U.toast = (msg, { icon = "check", action, onAction } = {}) => {
    const host = U.$(".toasts");
    const el = document.createElement("div");
    el.className = "toast";
    el.setAttribute("role", "status");
    el.innerHTML = `${U.icon(icon)}<span>${U.esc(msg)}</span>${action ? `<button type="button">${U.esc(action)}</button>` : ""}`;
    if (action) el.querySelector("button").addEventListener("click", () => { onAction && onAction(); close(); });
    host.appendChild(el);
    while (host.children.length > 2) host.firstElementChild.remove();
    let closed = false;
    function close() {
      if (closed) return;
      closed = true;
      el.classList.add("out");
      el.addEventListener("animationend", () => el.remove(), { once: true });
    }
    setTimeout(close, 3200);
  };

  U.parseHash = () => {
    const raw = location.hash.replace(/^#/, "") || "/";
    const [path, qs] = raw.split("?");
    return { path, parts: path.split("/").filter(Boolean), query: new URLSearchParams(qs || "") };
  };

  window.U = U;
})();
