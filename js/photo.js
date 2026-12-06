(function () {
  const src = (id, w) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=72`;

  /* Card-sized by default, wider sources for hero and gallery */
  window.Photo = {
    src,
    img(id, { alt = "", w = 600, sizes = "(min-width: 1080px) 280px, (min-width: 720px) 33vw, 50vw", cls = "", eager = false } = {}) {
      const set = [w / 2, w, w * 1.5, w * 2].map((x) => `${src(id, Math.round(x))} ${Math.round(x)}w`).join(", ");
      return `<img class="${cls}" src="${src(id, w)}" srcset="${set}" sizes="${sizes}" alt="${U.esc(alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" onload="this.classList.add('in')">`;
    },
  };
})();
