(function () {
  const APPAREL = ["XS", "S", "M", "L", "XL", "XXL"];
  const WAIST = ["28", "30", "32", "34", "36"];
  const SHOES = ["7", "8", "9", "10", "11", "12"];
  const ONE = ["One size"];

  /* Unsplash photo ids, served from images.unsplash.com */
  const IMG = {
    teeFlat: "1651761179569-4ba2aa054997", teeHanger: "1778671394516-8270eac13c42", teeWall: "1581655353564-df123a1eb820",
    teePair: "1737094540182-d602f8a7dd1d", crewWhite: "1620799140408-edc6dcb6d633", crewBlack: "1499971856191-1a420a42b498",
    zipHoodie: "1655141559697-f927ed68170c", graphicHoodie: "1680292783974-a9a336c10366",
    denimRaw: "1611312449408-fcece27cdbb7", denimLight: "1543076447-215ad9ba6923",
    jeansBlack: "1718252540511-e958742e4165", jeansIndigo: "1714143136372-ddaf8b606da7", jeansStack: "1637069585336-827b298fe84a",
    shortsDenim: "1591195853828-11db59a44f6b", shortsPleated: "1789110853613-4ace8d4041e3",
    capWhite: "1691256676359-20e5c6d4bc92", capGrey: "1521369909029-2afed882baee", trucker: "1588850561407-ed78c282e89b",
    beanie: "1618354691792-d1d42acfd860", toteNatural: "1574365569389-a10d488ca3fb", toteBlack: "1578237493287-8d4d2b03591a",
    sneakerBlack: "1632497775897-815042a13216",
    heroMan: "1770909792040-ccfac330491d", heroMan2: "1771092358890-0db24db44e56", storeRack: "1603400521630-9f2de124b33b", storeInside: "1441984904996-e0b6ba687e04",
  };

  const C = (name, hex, imgs) => ({ name, hex, imgs });
  const P = (o) => ({ compareAt: null, isNew: false, best: false, soldOut: {}, low: {}, ...o });

  const products = [
    P({ id: "essential-tee", name: "Essential Tee", cat: "tops", price: 38, sizes: APPAREL, isNew: true, best: true,
      colors: [C("White", "#F5F5F2", [IMG.teeFlat, IMG.teeHanger, IMG.teeWall])], low: { White: ["XL"] },
      desc: "A thick, soft tee that keeps its shape wash after wash. Boxy through the body with a slightly dropped shoulder.",
      details: ["240gsm combed cotton jersey", "Ribbed crew neck that stays flat", "Pre-shrunk, so the fit you buy is the fit you keep"],
      fit: "Relaxed fit. Take your usual size, or size down for a closer cut.", care: "Machine wash cold, tumble dry low." }),
    P({ id: "tee-two-pack", name: "Tee Two Pack", cat: "tops", price: 60, sizes: APPAREL,
      colors: [C("White", "#F5F5F2", [IMG.teePair])], soldOut: { White: ["XS"] },
      desc: "Two of our lighter everyday tees, folded and ready. One to wear, one in the wash.",
      details: ["180gsm cotton jersey", "Set of two", "Straight hem"],
      fit: "Regular fit. Take your usual size.", care: "Machine wash cold, hang to dry." }),
    P({ id: "heavy-crewneck", name: "Heavy Crewneck", cat: "tops", price: 72, sizes: APPAREL, best: true,
      colors: [C("White", "#F5F5F2", [IMG.crewWhite]), C("Black", "#141414", [IMG.crewBlack])], soldOut: { Black: ["XXL"] }, low: { White: ["M"] },
      desc: "A clean crewneck sweatshirt with a brushed inside. Easy to wear on its own or over a tee.",
      details: ["380gsm brushed-back fleece", "Rib trims at neck, cuff and hem", "Set-in sleeves"],
      fit: "Regular fit. Take your usual size.", care: "Machine wash cold, tumble dry low." }),
    P({ id: "zip-hoodie", name: "Zip Hoodie", cat: "tops", price: 88, sizes: APPAREL, isNew: true,
      colors: [C("Charcoal", "#4A4A4C", [IMG.zipHoodie])], soldOut: { Charcoal: ["XS", "S"] },
      desc: "A full-zip hoodie in soft charcoal fleece with a lined hood and metal zip pulls.",
      details: ["400gsm cotton fleece", "Double-layer hood with flat drawcords", "Metal zip and pulls"],
      fit: "Relaxed fit with room to layer. Take your usual size.", care: "Machine wash cold inside out, lay flat to dry." }),
    P({ id: "tomorrow-hoodie", name: "Tomorrow Hoodie", cat: "tops", price: 78, compareAt: 96, sizes: APPAREL,
      colors: [C("Black", "#141414", [IMG.graphicHoodie])], low: { Black: ["L"] },
      desc: "Our heavyweight pullover with a soft-touch print across the front. Last few in this run.",
      details: ["420gsm loopback cotton", "Water-based print that won't crack", "Kangaroo pocket"],
      fit: "Relaxed fit. Take your usual size.", care: "Wash inside out, cold." }),
    P({ id: "denim-jacket", name: "Denim Jacket", cat: "outerwear", price: 128, sizes: APPAREL, isNew: true, best: true,
      colors: [C("Raw", "#1F2A44", [IMG.denimRaw]), C("Light wash", "#9DB4CC", [IMG.denimLight])], soldOut: { "Light wash": ["XXL"] },
      desc: "A classic trucker jacket in sturdy denim that softens and fades the more you wear it.",
      details: ["13.5oz cotton denim", "Two chest pockets with button flaps", "Metal shank buttons"],
      fit: "Regular fit, cut to wear over a tee or a light knit.", care: "Wash rarely, cold and inside out." }),
    P({ id: "straight-jeans", name: "Straight Jeans", cat: "bottoms", price: 96, sizes: WAIST, best: true,
      colors: [C("Black", "#141414", [IMG.jeansBlack]), C("Indigo", "#2E3F5C", [IMG.jeansIndigo, IMG.jeansStack])], low: { Indigo: ["30"] },
      desc: "Our everyday jean. Mid rise, straight through the leg, and easy to roll at the hem.",
      details: ["12oz stretch denim", "Five pockets", "Button fly"],
      fit: "Straight leg, mid rise. Take your usual waist size.", care: "Machine wash cold inside out." }),
    P({ id: "denim-shorts", name: "Denim Shorts", cat: "bottoms", price: 58, sizes: WAIST,
      colors: [C("Light wash", "#9DB4CC", [IMG.shortsDenim])],
      desc: "Light-wash denim shorts with a lived-in finish and a rolled hem.",
      details: ["Cotton denim", "Distressed finish", "Rolled hem"],
      fit: "High rise, relaxed through the leg.", care: "Machine wash cold." }),
    P({ id: "pleated-shorts", name: "Pleated Shorts", cat: "bottoms", price: 54, compareAt: 72, sizes: APPAREL, isNew: true,
      colors: [C("White", "#F5F5F2", [IMG.shortsPleated])], soldOut: { White: ["XS"] },
      desc: "Crisp pleated shorts in a light cotton twill. Made for warm days.",
      details: ["Cotton twill", "Front pleats", "Side pockets"],
      fit: "Relaxed fit, sits mid-thigh.", care: "Machine wash cold, warm iron." }),
    P({ id: "six-panel-cap", name: "Six Panel Cap", cat: "accessories", price: 32, sizes: ONE, best: true,
      colors: [C("White", "#F5F5F2", [IMG.capWhite]), C("Washed grey", "#6B6E72", [IMG.capGrey])],
      desc: "A six-panel cap in washed cotton with an adjustable strap at the back.",
      details: ["Washed cotton twill", "Adjustable strap", "Embroidered eyelets"],
      fit: "One size, adjusts to fit most.", care: "Spot clean." }),
    P({ id: "trucker-cap", name: "Trucker Cap", cat: "accessories", price: 28, sizes: ONE,
      colors: [C("White", "#F5F5F2", [IMG.trucker])],
      desc: "A structured trucker cap with a breathable mesh back and snap closure.",
      details: ["Foam front panel", "Mesh back", "Snapback closure"],
      fit: "One size, adjusts to fit most.", care: "Spot clean." }),
    P({ id: "cuff-beanie", name: "Cuff Beanie", cat: "accessories", price: 26, sizes: ONE, isNew: true,
      colors: [C("Black", "#141414", [IMG.beanie])],
      desc: "A soft rib beanie with a deep fold-up cuff. Warm without the itch.",
      details: ["Merino and recycled nylon blend", "Fold-up cuff", "Woven patch"],
      fit: "One size, stretches to fit.", care: "Hand wash cold, lay flat to dry." }),
    P({ id: "canvas-tote", name: "Canvas Tote", cat: "accessories", price: 34, sizes: ONE,
      colors: [C("Natural", "#E8E1D3", [IMG.toteNatural]), C("Black", "#141414", [IMG.toteBlack])],
      desc: "A heavy canvas tote with long handles. Fits a laptop, groceries, or both.",
      details: ["16oz cotton canvas", "Reinforced handles", "Inside slip pocket"],
      fit: "40 x 38 x 12 cm, handle drop 26 cm.", care: "Spot clean." }),
    P({ id: "court-sneaker", name: "Court Sneaker", cat: "shoes", price: 128, sizes: SHOES, isNew: true, best: true,
      colors: [C("Black", "#141414", [IMG.sneakerBlack])], soldOut: { Black: ["7", "12"] }, low: { Black: ["9", "10"] },
      desc: "A low-profile leather sneaker on a cupsole that is built to be resoled, not replaced.",
      details: ["Full-grain leather upper", "Stitched rubber cupsole", "Cushioned cork footbed"],
      fit: "True to size. Half sizes, take the size up.", care: "Wipe clean with a damp cloth." }),
  ];

  const categories = [
    { id: "tops", name: "Tops" },
    { id: "outerwear", name: "Outerwear" },
    { id: "bottoms", name: "Bottoms" },
    { id: "shoes", name: "Shoes" },
    { id: "accessories", name: "Accessories" },
  ];

  const sizeGuides = {
    apparel: { head: ["Size", "Chest (cm)", "Length (cm)", "Sleeve (cm)"], rows: [["XS", "96", "68", "60"], ["S", "102", "70", "62"], ["M", "108", "72", "64"], ["L", "114", "74", "66"], ["XL", "120", "76", "67"], ["XXL", "126", "78", "68"]] },
    waist: { head: ["Size", "Waist (cm)", "Hip (cm)", "Inseam (cm)"], rows: [["28", "72", "98", "78"], ["30", "77", "103", "79"], ["32", "82", "108", "80"], ["34", "87", "113", "81"], ["36", "92", "118", "82"]] },
    shoes: { head: ["US", "UK", "EU", "Foot (cm)"], rows: [["7", "6", "40", "25"], ["8", "7", "41", "26"], ["9", "8", "42", "27"], ["10", "9", "43", "28"], ["11", "10", "44.5", "29"], ["12", "11", "46", "30"]] },
  };

  const SHIPPING = [
    { id: "standard", name: "Standard", eta: "3 to 5 working days", price: 6 },
    { id: "express", name: "Express", eta: "1 to 2 working days", price: 14 },
  ];
  const FREE_SHIP = 100;
  const PROMOS = { RAJ10: { pct: 10, label: "10% off" } };

  const allColors = {};
  products.forEach((p) => p.colors.forEach((c) => { allColors[c.name] = c.hex; }));

  window.DATA = {
    IMG, colors: allColors, products, categories, sizeGuides, SHIPPING, FREE_SHIP, PROMOS,
    byId: (id) => products.find((p) => p.id === id),
    guideFor: (p) => (p.sizes === WAIST ? sizeGuides.waist : p.sizes === SHOES ? sizeGuides.shoes : p.sizes === ONE ? null : sizeGuides.apparel),
  };
})();
