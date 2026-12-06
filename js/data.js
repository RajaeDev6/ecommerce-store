(function () {
  const C = {
    Chalk: "#F2F0EA", Ink: "#1E1B4B", Lilac: "#B9A3F5", Sage: "#8A9A7B",
    Clay: "#B9765A", Oat: "#D9CBB0", Stone: "#9C9A92", Black: "#1C1B22",
  };
  const APPAREL = ["XS", "S", "M", "L", "XL", "XXL"];
  const WAIST = ["28", "30", "32", "34", "36"];
  const SHOES = ["7", "8", "9", "10", "11", "12"];
  const ONE = ["One size"];

  const P = (o) => ({ compareAt: null, isNew: false, best: false, soldOut: {}, low: {}, ...o, colors: o.colors.map((n) => ({ name: n, hex: C[n] })) });

  const products = [
    P({ id: "everyday-heavy-tee", name: "Everyday Heavy Tee", type: "tee", cat: "tops", price: 38, colors: ["Chalk", "Ink", "Sage", "Clay"], sizes: APPAREL, isNew: true, best: true,
      soldOut: { Clay: ["XS"] }, low: { Sage: ["XL"] },
      desc: "A thick, soft tee that keeps its shape wash after wash. Boxy through the body with a slightly dropped shoulder.",
      details: ["240gsm combed cotton jersey", "Ribbed crew neck that stays flat", "Pre-shrunk, so the fit you buy is the fit you keep"],
      fit: "Relaxed fit. Take your usual size, or size down for a closer cut.", care: "Machine wash cold, tumble dry low." }),
    P({ id: "loopback-hoodie", name: "Loopback Hoodie", type: "hoodie", cat: "tops", price: 88, colors: ["Ink", "Lilac", "Oat", "Sage"], sizes: APPAREL, best: true,
      soldOut: { Lilac: ["XXL"], Oat: ["XS", "S"] },
      desc: "Our warmest everyday layer, cut from loopback cotton with a double-lined hood and a roomy kangaroo pocket.",
      details: ["420gsm loopback cotton", "Double-layer hood with flat drawcords", "Ribbed cuffs and hem"],
      fit: "Relaxed fit with room to layer. Take your usual size.", care: "Machine wash cold inside out, lay flat to dry." }),
    P({ id: "weekend-crewneck", name: "Weekend Crewneck", type: "crew", cat: "tops", price: 72, colors: ["Oat", "Lilac", "Clay"], sizes: APPAREL,
      desc: "A clean crewneck sweatshirt with a brushed inside. Easy to wear on its own or over a tee.",
      details: ["380gsm brushed-back fleece", "Raglan sleeves for easy movement", "Rib trims at neck, cuff and hem"],
      fit: "Regular fit. Take your usual size.", care: "Machine wash cold, tumble dry low." }),
    P({ id: "pocket-tee", name: "Pocket Tee", type: "tee", cat: "tops", price: 30, compareAt: 42, colors: ["Oat", "Stone", "Black"], sizes: APPAREL,
      soldOut: { Black: ["M"] }, low: { Oat: ["S", "L"] },
      desc: "A lighter tee for warmer days, softened with an enzyme wash so it feels broken in from day one.",
      details: ["180gsm slub cotton", "Enzyme washed for a soft hand", "Straight hem with side vents"],
      fit: "Regular fit. Take your usual size.", care: "Machine wash cold, hang to dry." }),
    P({ id: "field-overshirt", name: "Field Overshirt", type: "overshirt", cat: "outerwear", price: 118, colors: ["Sage", "Oat", "Ink"], sizes: APPAREL, isNew: true, best: true,
      desc: "Part shirt, part jacket. Heavy cotton twill with two flap pockets, made for the in-between months.",
      details: ["Heavy cotton twill", "Two chest pockets with button flaps", "Corozo buttons"],
      fit: "Relaxed fit, cut to wear over a tee or a light knit.", care: "Machine wash cold, hang to dry." }),
    P({ id: "wool-blend-coat", name: "Wool Blend Coat", type: "coat", cat: "outerwear", price: 240, colors: ["Clay", "Ink", "Stone"], sizes: APPAREL, isNew: true,
      soldOut: { Clay: ["XS", "XXL"] }, low: { Ink: ["M"] },
      desc: "A long, structured coat in a warm wool blend, with a notch lapel and a clean four-button front.",
      details: ["70% recycled wool, 30% polyamide", "Fully lined with internal pocket", "Falls just below the knee"],
      fit: "Tailored fit with room for a knit underneath. Take your usual size.", care: "Dry clean only." }),
    P({ id: "cord-overshirt", name: "Cord Overshirt", type: "overshirt", cat: "outerwear", price: 98, compareAt: 130, colors: ["Clay", "Black"], sizes: APPAREL,
      soldOut: { Black: ["S"] },
      desc: "Soft 8-wale corduroy in a relaxed overshirt shape. Wears in nicely over time.",
      details: ["8-wale cotton corduroy", "Two chest pockets", "Curved hem"],
      fit: "Relaxed fit. Size down for a closer cut.", care: "Machine wash cold inside out." }),
    P({ id: "pleated-trousers", name: "Pleated Trousers", type: "trousers", cat: "bottoms", price: 96, colors: ["Oat", "Ink", "Black"], sizes: WAIST, best: true,
      low: { Oat: ["30"] },
      desc: "Single-pleat trousers with a wide, easy leg and a pressed crease that holds through the day.",
      details: ["Stretch cotton twill", "Single front pleat", "Belt loops and button back pockets"],
      fit: "Wide leg, high rise. Take your usual waist size.", care: "Machine wash cold, warm iron." }),
    P({ id: "relaxed-chino", name: "Relaxed Chino", type: "trousers", cat: "bottoms", price: 84, colors: ["Stone", "Sage", "Chalk"], sizes: WAIST,
      desc: "A dependable chino with a little more room through the thigh and a gentle taper to the ankle.",
      details: ["Organic cotton twill", "Slanted front pockets", "Garment washed"],
      fit: "Relaxed through the thigh, tapered leg.", care: "Machine wash cold, tumble dry low." }),
    P({ id: "sweat-shorts", name: "Sweat Shorts", type: "shorts", cat: "bottoms", price: 54, colors: ["Lilac", "Sage", "Ink"], sizes: APPAREL, isNew: true,
      desc: "The matching shorts to our Loopback Hoodie, with a drawcord waist and deep side pockets.",
      details: ["420gsm loopback cotton", "Elastic waist with flat drawcord", "Sits just above the knee"],
      fit: "Regular fit. Take your usual size.", care: "Machine wash cold, lay flat to dry." }),
    P({ id: "canvas-cap", name: "Canvas Cap", type: "cap", cat: "accessories", price: 32, colors: ["Ink", "Lilac", "Clay"], sizes: ONE, best: true,
      desc: "A six-panel cap in washed canvas with a curved brim and an adjustable strap at the back.",
      details: ["Washed cotton canvas", "Adjustable strap with metal clasp", "Embroidered eyelets"],
      fit: "One size, adjusts to fit most.", care: "Spot clean." }),
    P({ id: "rib-beanie", name: "Rib Beanie", type: "beanie", cat: "accessories", price: 28, colors: ["Lilac", "Sage", "Oat", "Black"], sizes: ONE, isNew: true,
      desc: "A chunky rib beanie with a deep cuff and a soft pom. Warm without the itch.",
      details: ["Merino and recycled nylon blend", "Fold-up cuff", "Pom you can remove"],
      fit: "One size, stretches to fit.", care: "Hand wash cold, lay flat to dry." }),
    P({ id: "market-tote", name: "Market Tote", type: "tote", cat: "accessories", price: 36, colors: ["Chalk", "Sage", "Clay"], sizes: ONE,
      desc: "A heavy canvas tote that stands up on its own. Fits a laptop, groceries, or both.",
      details: ["16oz cotton canvas", "Reinforced box-stitched handles", "Inside slip pocket"],
      fit: "40 x 38 x 12 cm, handle drop 26 cm.", care: "Spot clean." }),
    P({ id: "court-sneaker", name: "Court Sneaker", type: "sneaker", cat: "shoes", price: 128, colors: ["Chalk", "Ink", "Clay"], sizes: SHOES, best: true,
      soldOut: { Ink: ["7", "12"] }, low: { Chalk: ["9", "10"] },
      desc: "A low-profile leather sneaker on a cupsole that is built to be resoled, not replaced.",
      details: ["Full-grain leather upper", "Stitched rubber cupsole", "Cushioned cork footbed"],
      fit: "True to size. Half sizes, take the size up.", care: "Wipe clean with a damp cloth." }),
    P({ id: "runner-low", name: "Runner Low", type: "sneaker", cat: "shoes", price: 112, colors: ["Sage", "Oat"], sizes: SHOES, isNew: true,
      desc: "A light, everyday runner with a suede and mesh upper and a soft foam sole.",
      details: ["Suede and recycled mesh upper", "Lightweight foam midsole", "Removable insole"],
      fit: "True to size.", care: "Brush suede when dry." }),
    P({ id: "garment-dyed-hoodie", name: "Garment Dyed Hoodie", type: "hoodie", cat: "tops", price: 96, colors: ["Clay", "Stone"], sizes: APPAREL,
      low: { Stone: ["M", "L"] },
      desc: "Dyed after it is sewn, so every piece has a slightly washed, lived-in colour of its own.",
      details: ["400gsm cotton fleece", "Garment dyed", "Kangaroo pocket"],
      fit: "Relaxed fit. Take your usual size.", care: "Wash with similar colours, cold." }),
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

  window.DATA = {
    colors: C, products, categories, sizeGuides, SHIPPING, FREE_SHIP, PROMOS,
    byId: (id) => products.find((p) => p.id === id),
    guideFor: (p) => (p.sizes === WAIST ? sizeGuides.waist : p.sizes === SHOES ? sizeGuides.shoes : p.sizes === ONE ? null : sizeGuides.apparel),
  };
})();
