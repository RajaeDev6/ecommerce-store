/* Flat garment illustrations drawn in a 400 x 500 box, so every product image is local and recolours with its variant */
(function () {
  const { mix, isDark } = U;
  let uid = 0;

  const G = {};

  G.tee = ({ c, s, d, back }) => `
    <path fill="${c}" d="M136 112 L174 92 Q200 106 226 92 L264 112 L326 150 L302 202 L268 186 L270 404 Q200 414 130 404 L132 186 L98 202 L74 150 Z"/>
    ${back ? `<path fill="none" stroke="${s}" stroke-width="6" stroke-linecap="round" d="M174 92 Q200 106 226 92"/>`
      : `<path fill="${d}" d="M174 92 Q200 86 226 92 Q200 128 174 92 Z"/><path fill="none" stroke="${s}" stroke-width="6" stroke-linecap="round" d="M174 92 Q200 130 226 92"/>`}
    <g fill="none" stroke="${s}" stroke-width="3" stroke-linecap="round">
      <path d="M136 112 Q146 150 132 186 M264 112 Q254 150 268 186"/>
      <path d="M85 146 L108 197 M315 146 L292 197" stroke-dasharray="5 6"/>
      <path d="M131 392 Q200 402 269 392" stroke-dasharray="5 6"/>
    </g>`;
  G.tee.ground = 418; G.tee.detail = "110 60 180 225";

  const sweatBody = "M148 120 L112 132 Q92 140 86 176 L66 366 Q84 374 102 370 L122 220 L126 420 Q200 430 274 420 L278 220 L298 370 Q316 374 334 366 L314 176 Q308 140 288 132 L252 120 Z";
  const sweatSeams = (s) => `
    <g fill="none" stroke="${s}" stroke-width="3" stroke-linecap="round">
      <path d="M140 124 Q128 176 122 220 M260 124 Q272 176 278 220"/>
      <path d="M69 346 Q86 354 103 350 M331 346 Q314 354 297 350"/>
      <path d="M126 398 Q200 408 274 398"/>
    </g>`;

  G.hoodie = ({ c, s, d, back }) => `
    <path fill="${c}" d="${sweatBody}"/>
    ${sweatSeams(s)}
    ${back ? `
      <path fill="${c}" d="M142 128 Q136 58 200 50 Q264 58 258 128 Q200 152 142 128 Z"/>
      <path fill="none" stroke="${s}" stroke-width="3" stroke-linecap="round" d="M200 52 L200 140 M142 128 Q200 152 258 128"/>`
    : `
      <path fill="${c}" d="M142 128 Q136 58 200 50 Q264 58 258 128 Z"/>
      <path fill="${d}" d="M164 130 Q166 82 200 76 Q234 82 236 130 Q200 152 164 130 Z"/>
      <path fill="none" stroke="${s}" stroke-width="3" d="M164 130 Q166 82 200 76 Q234 82 236 130"/>
      <g stroke="${d}" stroke-width="6" stroke-linecap="round"><path d="M186 144 L182 214 M214 144 L218 214"/></g>
      <path fill="none" stroke="${s}" stroke-width="3" stroke-linejoin="round" d="M150 318 L250 318 L268 394 L132 394 Z M150 318 L140 360 M250 318 L260 360"/>`}`;
  G.hoodie.ground = 432; G.hoodie.detail = "100 40 200 250";

  G.crew = ({ c, s, d, back }) => `
    <path fill="${c}" d="${sweatBody}"/>
    ${sweatSeams(s)}
    ${back ? `<path fill="none" stroke="${s}" stroke-width="6" stroke-linecap="round" d="M162 120 Q200 134 238 120"/>`
      : `<path fill="${d}" d="M162 120 Q200 110 238 120 Q200 156 162 120 Z"/>
         <path fill="none" stroke="${s}" stroke-width="5" stroke-linecap="round" d="M162 120 Q200 158 238 120 M170 126 Q200 146 230 126"/>`}`;
  G.crew.ground = 432; G.crew.detail = "100 60 200 250";

  G.overshirt = ({ c, s, d, back }) => `
    <path fill="${c}" d="M150 116 L114 128 Q94 136 88 172 L70 380 Q88 388 106 384 L124 222 L124 428 L276 428 L276 222 L294 384 Q312 388 330 380 L312 172 Q306 136 286 128 L250 116 Z"/>
    <g fill="none" stroke="${s}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
      <path d="M140 122 Q128 176 124 222 M260 122 Q272 176 276 222"/>
      <path d="M72 362 Q90 370 107 366 M328 362 Q310 370 293 366"/>
    </g>
    ${back ? `<path fill="none" stroke="${s}" stroke-width="3" stroke-linecap="round" d="M138 172 Q200 186 262 172 M160 116 Q200 128 240 116"/>`
    : `
      <path fill="${d}" d="M162 116 Q200 108 238 116 L200 152 Z"/>
      <path fill="${c}" stroke="${s}" stroke-width="3" stroke-linejoin="round" d="M160 114 L200 152 L184 178 L146 132 Z M240 114 L200 152 L216 178 L254 132 Z"/>
      <path fill="none" stroke="${s}" stroke-width="3" d="M200 152 L200 428"/>
      <g fill="${s}">${[196, 248, 300, 352, 404].map((y) => `<circle cx="208" cy="${y}" r="5"/>`).join("")}</g>
      <g fill="none" stroke="${s}" stroke-width="3" stroke-linejoin="round"><path d="M140 206 H182 V256 Q161 264 140 256 Z M140 206 V222 H182 V206 M218 206 H260 V256 Q239 264 218 256 Z M218 206 V222 H260 V206"/></g>`}`;
  G.overshirt.ground = 436; G.overshirt.detail = "110 90 180 225";

  G.coat = ({ c, s, d, back }) => `
    <path fill="${c}" d="M150 104 L114 116 Q94 124 88 160 L72 400 Q90 408 108 404 L124 214 L118 466 L282 466 L276 214 L292 404 Q310 408 328 400 L312 160 Q306 124 286 116 L250 104 Z"/>
    <g fill="none" stroke="${s}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
      <path d="M140 110 Q128 166 124 214 M260 110 Q272 166 276 214"/>
      <path d="M74 382 Q92 390 109 386 M326 382 Q308 390 291 386"/>
    </g>
    ${back ? `<path fill="none" stroke="${s}" stroke-width="3" stroke-linecap="round" d="M200 300 L200 466 M158 104 Q200 118 242 104 M150 290 H250"/>`
    : `
      <path fill="${d}" d="M160 104 Q200 96 240 104 L200 240 Z"/>
      <path fill="${c}" stroke="${s}" stroke-width="3" stroke-linejoin="round" d="M158 102 L200 244 L180 236 L146 168 L164 150 L146 128 Z M242 102 L216 192 L236 168 L254 150 L254 128 Z"/>
      <path fill="none" stroke="${s}" stroke-width="3" d="M200 244 L206 466"/>
      <g fill="${s}"><circle cx="224" cy="280" r="6"/><circle cx="224" cy="340" r="6"/><circle cx="178" cy="280" r="6"/><circle cx="178" cy="340" r="6"/></g>
      <path fill="none" stroke="${s}" stroke-width="3" stroke-linecap="round" d="M136 360 H180 M220 360 H264"/>`}`;
  G.coat.ground = 474; G.coat.detail = "110 70 180 225";

  G.trousers = ({ c, s, d, back }) => `
    <path fill="${c}" d="M132 98 H268 L284 456 H214 L200 196 L186 456 H116 Z"/>
    <rect x="132" y="70" width="136" height="30" rx="4" fill="${c}"/>
    <g fill="none" stroke="${s}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
      <path d="M132 100 H268"/>
      <path d="M148 70 V100 M176 70 V100 M224 70 V100 M252 70 V100" stroke-width="5"/>
      <path d="M160 170 L152 448 M240 170 L248 448"/>
      <path d="M118 440 H184 M216 440 H282" stroke-dasharray="5 6"/>
      ${back ? `<path d="M146 128 H186 V166 L166 174 L146 166 Z M214 128 H254 V166 L234 174 L214 166 Z"/>`
        : `<path d="M200 100 V176 M200 176 Q214 168 214 132 V100"/><path d="M140 100 Q146 138 172 142 M260 100 Q254 138 228 142"/>`}
    </g>
    <circle cx="200" cy="85" r="5" fill="${d}"/>`;
  G.trousers.ground = 462; G.trousers.detail = "110 50 180 225";

  G.shorts = ({ c, s, d, back }) => `
    <path fill="${c}" d="M132 168 H268 L292 344 H210 L200 256 L190 344 H108 Z"/>
    <rect x="132" y="140" width="136" height="30" rx="6" fill="${c}"/>
    <g fill="none" stroke="${s}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
      <path d="M132 170 H268"/>
      <path d="M110 330 H190 M210 330 H290" stroke-dasharray="5 6"/>
      ${back ? `<path d="M150 196 H186 V228 L168 234 L150 228 Z"/>`
        : `<path d="M200 170 V230 M140 170 Q146 204 170 208 M260 170 Q254 204 230 208"/>`}
    </g>
    ${back ? "" : `<g stroke="${d}" stroke-width="5" stroke-linecap="round" fill="none"><path d="M194 160 Q186 190 178 204 M206 160 Q214 190 222 204"/></g>`}`;
  G.shorts.ground = 352; G.shorts.detail = "110 110 180 225";

  G.cap = ({ c, s, d, back }) => `
    <path fill="${c}" d="M104 300 Q104 168 200 164 Q296 168 296 300 Z"/>
    <g fill="none" stroke="${s}" stroke-width="3" stroke-linecap="round">
      <path d="M200 168 V300 M198 168 Q150 200 146 300 M202 168 Q250 200 254 300"/>
    </g>
    <circle cx="200" cy="166" r="9" fill="${d}"/>
    ${back ? `<path fill="${d}" d="M170 300 Q170 262 200 262 Q230 262 230 300 Z"/><path stroke="${s}" stroke-width="8" stroke-linecap="round" d="M166 300 H234"/>`
      : `<path fill="${d}" d="M94 300 Q200 282 306 300 Q326 330 300 344 Q200 320 100 344 Q74 330 94 300 Z"/><rect x="182" y="232" width="36" height="24" rx="6" fill="${s}"/>`}`;
  G.cap.ground = 352; G.cap.detail = "120 150 160 200";

  G.beanie = ({ c, s, d }) => {
    const id = "bn" + (++uid);
    return `
    <clipPath id="${id}"><path d="M120 320 Q120 156 200 150 Q280 156 280 320 Z"/></clipPath>
    <path fill="${c}" d="M120 320 Q120 156 200 150 Q280 156 280 320 Z"/>
    <g clip-path="url(#${id})" stroke="${s}" stroke-width="3">${[136, 156, 176, 196, 216, 236, 256].map((x) => `<path d="M${x + 4} 150 V320"/>`).join("")}</g>
    <circle cx="200" cy="138" r="30" fill="${c}"/>
    <circle cx="200" cy="138" r="30" fill="none" stroke="${s}" stroke-width="3" stroke-dasharray="3 5"/>
    <rect x="110" y="290" width="180" height="76" rx="20" fill="${c}"/>
    <rect x="110" y="290" width="180" height="76" rx="20" fill="none" stroke="${s}" stroke-width="3"/>
    <g stroke="${s}" stroke-width="3">${Array.from({ length: 13 }, (_, i) => `<path d="M${128 + i * 12} 298 V358"/>`).join("")}</g>
    <rect x="182" y="314" width="36" height="22" rx="5" fill="${d}"/>`;
  };
  G.beanie.ground = 380; G.beanie.detail = "110 250 180 225";

  G.tote = ({ c, s, d, back }) => `
    <path fill="none" stroke="${d}" stroke-width="14" stroke-linecap="round" d="M168 198 Q168 128 200 128 Q232 128 232 198"/>
    <path fill="none" stroke="${c}" stroke-width="14" stroke-linecap="round" d="M150 198 Q150 100 200 100 Q250 100 250 198"/>
    <path fill="${c}" d="M112 196 H288 L300 432 Q300 442 290 442 H110 Q100 442 100 432 Z"/>
    <g fill="none" stroke="${s}" stroke-width="3" stroke-linecap="round">
      <path d="M113 216 H287" stroke-dasharray="5 6"/>
      <path d="M142 198 V236 H158 V198 M242 198 V236 H258 V198"/>
    </g>
    ${back ? "" : `<rect x="176" y="398" width="48" height="18" rx="4" fill="${s}"/>`}`;
  G.tote.ground = 450; G.tote.detail = "110 90 180 225";

  G.sneaker = ({ c, s, d, back }) => `
    <g ${back ? 'transform="translate(400 0) scale(-1 1)"' : ""}>
    <path fill="${c}" d="M78 344 Q74 292 102 272 Q128 254 162 252 L212 224 Q240 210 258 230 L274 252 Q302 292 336 304 Q360 314 356 344 Z"/>
    <path fill="#F4F3F0" d="M70 352 Q70 338 84 338 H334 Q358 338 358 354 Q358 372 338 374 H88 Q70 374 70 352 Z"/>
    <g fill="none" stroke="${s}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
      <path d="M150 304 Q220 280 304 318"/>
      <path d="M302 292 Q334 300 352 330"/>
      <path d="M102 272 Q112 300 108 338"/>
    </g>
    <path fill="none" stroke="rgb(18 17 48 / .14)" stroke-width="3" d="M74 358 H356"/>
    <g stroke="${d}" stroke-width="6" stroke-linecap="round"><path d="M206 240 L226 262 M222 232 L244 254 M238 226 L256 246 M190 250 L208 270"/></g>
    <path fill="${d}" d="M92 284 Q84 260 100 246 Q112 262 112 278 Z"/>
    </g>`;
  G.sneaker.ground = 384; G.sneaker.detail = "160 190 200 250";

  G.tee.fit = [200, 253, 1.12];
  G.hoodie.fit = [200, 241, 1.05];
  G.crew.fit = [200, 271, 1.1];
  G.overshirt.fit = [200, 272, 1.1];
  G.coat.fit = [200, 285, 1.0];
  G.trousers.fit = [200, 266, 1.0];
  G.shorts.fit = [200, 246, 1.5];
  G.cap.fit = [200, 255, 1.45];
  G.beanie.fit = [200, 244, 1.3];
  G.tote.fit = [200, 271, 1.05];
  G.sneaker.fit = [214, 297, 1.2];

  function tileFor(hex, view) {
    const light = !isDark(hex) && (parseInt(hex.slice(1, 3), 16) + parseInt(hex.slice(3, 5), 16) + parseInt(hex.slice(5, 7), 16)) / 3 > 200;
    const base = light ? mix(hex, "#D6D4CD", 0.55) : mix(hex, "#F1F0EC", 0.84);
    return view === "back" ? mix(base, "#FFFFFF", 0.25) : base;
  }

  function paint(type, hex, view, fit = true) {
    const fn = G[type];
    const dark = isDark(hex);
    const p = { c: hex, s: dark ? "rgb(255 255 255 / .2)" : "rgb(18 17 48 / .18)", d: mix(hex, "#000000", dark ? 0.35 : 0.16), back: view === "back" };
    const art = `<ellipse cx="200" cy="${fn.ground}" rx="118" ry="9" fill="rgb(18 17 48 / .08)"/>${fn(p)}`;
    if (!fit) return art;
    const [cx, cy, k] = fn.fit;
    return `<g transform="translate(200 250) scale(${k}) translate(${-cx} ${-cy})">${art}</g>`;
  }

  window.Art = {
    types: Object.keys(G),
    tile: tileFor,
    svg(type, hex, view = "front", label = "") {
      const vb = view === "detail" ? G[type].detail : "0 0 400 500";
      const a11y = label ? `role="img" aria-label="${U.esc(label)}"` : 'aria-hidden="true"';
      return `<svg viewBox="${vb}" preserveAspectRatio="xMidYMid slice" ${a11y}><rect x="-200" y="-200" width="800" height="900" fill="${tileFor(hex, view)}"/>${paint(type, hex, view === "detail" ? "front" : view, view !== "detail")}</svg>`;
    },
    /* items: [{ type, hex, x, y, scale }] placed in a custom viewBox */
    scene(items, { bg, vb = "0 0 800 600", label = "" } = {}) {
      const a11y = label ? `role="img" aria-label="${U.esc(label)}"` : 'aria-hidden="true"';
      const body = items.map((it) => `<g transform="translate(${it.x} ${it.y}) scale(${it.scale || 1})${it.rotate ? ` rotate(${it.rotate} 200 250)` : ""}">${paint(it.type, it.hex, "front", false)}</g>`).join("");
      return `<svg viewBox="${vb}" preserveAspectRatio="xMidYMid slice" ${a11y}><rect x="-1000" y="-1000" width="4000" height="4000" fill="${bg}"/>${body}</svg>`;
    },
  };
})();
