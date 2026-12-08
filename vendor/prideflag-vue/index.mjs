import { defineComponent, computed, openBlock, createElementBlock, mergeProps } from "vue";
const pct = (n) => `${+n.toFixed(2)}%`;
const TOP_LEVEL_COMMA = /,\s*(?![^(]*\))/;
const TOP_LEVEL_SPACE = /\s+(?![^(]*\))/;
function parseBands(stops2) {
  const entries = stops2.split(TOP_LEVEL_COMMA).map((entry) => entry.trim().split(TOP_LEVEL_SPACE));
  if (entries.every((tokens) => tokens.length === 1)) return [{ colour: entries[0][0], start: 0, end: 100 }];
  return entries.map(([colour, ...positions], i) => {
    const [a, b] = positions.map((p) => parseFloat(p));
    if (i === 0) return { colour, start: 0, end: a };
    if (i === entries.length - 1) return { colour, start: a, end: 100 };
    return { colour, start: a, end: b };
  });
}
function formatBands(bands) {
  const merged = [];
  for (const band of bands) {
    const last = merged[merged.length - 1];
    if (last && last.colour.toLowerCase() === band.colour.toLowerCase()) last.end = band.end;
    else merged.push({ ...band });
  }
  if (merged.length === 1) return `${merged[0].colour}, ${merged[0].colour}`;
  return merged.map(
    ({ colour, start, end }, i) => i === 0 ? `${colour} ${pct(end)}` : i === merged.length - 1 ? `${colour} ${pct(start)}` : `${colour} ${pct(start)} ${pct(end)}`
  ).join(", ");
}
function mirrorBands(bands) {
  return [...bands].reverse().map(({ colour, start, end }) => ({ colour, start: 100 - end, end: 100 - start }));
}
function repeatBands(bands, times) {
  const out = [];
  for (let k = 0; k < times; k++) {
    for (const { colour, start, end } of bands) out.push({ colour, start: (k * 100 + start) / times, end: (k * 100 + end) / times });
  }
  return out;
}
const UNSAFE_COLOUR = /[;:{}<>"'\\]|^\s*$/;
function isSafeColour(colour) {
  return typeof colour === "string" && !UNSAFE_COLOUR.test(colour);
}
const num$1 = (v) => String(+v.toFixed(4));
const layerWidth = (value) => typeof value === "number" && value > 0 && value <= 10 ? value : 1;
function fill(colour) {
  if (!isSafeColour(colour)) throw new TypeError(`prideflag: not a usable colour: ${String(colour)}`);
  return colour;
}
const shapes = {
  polygon(colour, points) {
    return `<polygon fill="${fill(colour)}" points="${points.map(([x, y]) => `${num$1(x)},${num$1(y)}`).join(" ")}"/>`;
  },
  /**
   * A chevron or triangle at the hoist, pointing away from it: filled from the hoist up to two
   * edges that meet at (apex, 0.5) and cross the top and bottom edges at x = top. top 0 gives a
   * triangle with its base on the hoist; a negative top starts the edges on the hoist itself.
   * Stack several, outermost first, for bands like the Progress Pride flag.
   *
   * The edges carry on past the top and bottom, so the whole shape is one triangle. Where the
   * hoist is longer than the shapes (a narrow flag with `fit: 'contain'`) the outer bands still
   * reach along it at the same angle instead of stopping at the old corners.
   */
  chevron(colour, top, apex) {
    if (!(apex > top)) return shapes.polygon(colour, [[-1, 0], [top, 0], [apex, 0.5], [top, 1], [-1, 1]]);
    const reach = 0.5 * (top + 1) / (apex - top);
    return shapes.polygon(colour, [[-1, -reach], [apex, 0.5], [-1, 1 + reach]]);
  },
  circle(colour, cx, cy, r) {
    return `<circle fill="${fill(colour)}" cx="${num$1(cx)}" cy="${num$1(cy)}" r="${num$1(r)}"/>`;
  },
  /** A circle outline; r is measured to the middle of the line. */
  ring(colour, cx, cy, r, width) {
    return `<circle fill="none" stroke="${fill(colour)}" stroke-width="${num$1(width)}" cx="${num$1(cx)}" cy="${num$1(cy)}" r="${num$1(r)}"/>`;
  },
  /**
   * A segment of a ring around (cx, cy), between radii inner and outer (0 for a pie slice), from
   * angle `from` to `to` in degrees, clockwise from the top. Twelve of 30 degrees make a full ring.
   */
  sector(colour, cx, cy, inner, outer, from, to) {
    const at = (r, deg) => {
      const a = deg * Math.PI / 180;
      return `${num$1(cx + r * Math.sin(a))} ${num$1(cy - r * Math.cos(a))}`;
    };
    const large = Math.abs(to - from) > 180 ? 1 : 0;
    const outerArc = `M${at(outer, from)}A${num$1(outer)} ${num$1(outer)} 0 ${large} 1 ${at(outer, to)}`;
    const innerArc = inner > 0 ? `L${at(inner, to)}A${num$1(inner)} ${num$1(inner)} 0 ${large} 0 ${at(inner, from)}` : `L${num$1(cx)} ${num$1(cy)}`;
    return shapes.path(colour, `${outerArc}${innerArc}Z`);
  },
  /** A path drawn as a line `width` wide rather than filled, e.g. arcs or an infinity sign. */
  stroke(colour, width, d) {
    if (/["<>]/.test(d)) throw new TypeError('prideflag: a path may not contain " < or >');
    return `<path fill="none" stroke="${fill(colour)}" stroke-width="${num$1(width)}" stroke-linejoin="round" d="${d}"/>`;
  },
  /** Any SVG path, e.g. a symbol drawn in a vector editor and scaled to flag heights. */
  path(colour, d) {
    if (/["<>]/.test(d)) throw new TypeError('prideflag: a path may not contain " < or >');
    return `<path fill="${fill(colour)}" d="${d}"/>`;
  }
};
function svgUrl(attrs, body) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" ${attrs}>${body}</svg>`;
  const encoded = encodeURIComponent(svg).replace(/['()]/g, (c) => `%${c.charCodeAt(0).toString(16).toUpperCase()}`);
  return `url('data:image/svg+xml,${encoded}')`;
}
const turn = (body, height) => `<g transform="matrix(0 -1 1 0 0 ${num$1(height)})">${body}</g>`;
const flipX = (body, width) => `<g transform="matrix(-1 0 0 1 ${num$1(width)} 0)">${body}</g>`;
const keptView = (box, align, content, name = "") => `<svg${name ? ` class="${name}"` : ""} width="100%" height="100%" viewBox="${box}" preserveAspectRatio="${align} meet" overflow="visible">${content}</svg>`;
function fillLayer(box, body, narrow, align) {
  return svgUrl(
    'width="100%" height="100%"',
    `<style>.b{display:none}@media (${narrow}){.a{display:none}.b{display:inline}}</style><defs><g id="s">${body}</g></defs>` + keptView(box, align, '<use href="#s"/>', "a") + `<svg class="b" width="100%" height="100%" viewBox="${box}" preserveAspectRatio="none"><use href="#s"/></svg>`
  );
}
function overlayLayers(overlay, orientation = "horizontal", options = {}) {
  if (!overlay || typeof overlay !== "object") return [];
  const layers = [];
  const vertical = orientation === "vertical";
  const flip = options.flip === true || options.flip === "";
  const { center, hoist, full } = overlay;
  if (typeof center === "string" && center) {
    const w = layerWidth(overlay.centerWidth);
    const body = flip ? `<g transform="scale(-1 1)">${center}</g>` : center;
    layers.push(
      vertical ? `${svgUrl(`viewBox="${num$1(-w / 2)} -0.5 ${num$1(w)} 1" width="${num$1(100 * w)}" height="100"`, body)} center / contain no-repeat` : `${svgUrl(`viewBox="-0.5 ${num$1(-w / 2)} 1 ${num$1(w)}" width="100" height="${num$1(100 * w)}"`, turn(body, 0))} center / contain no-repeat`
    );
  }
  if (typeof hoist === "string" && hoist) {
    const w = layerWidth(overlay.hoistWidth);
    const real = flip ? flipX(hoist, w) : hoist;
    const body = vertical ? real : turn(real, w);
    const box = vertical ? `0 0 ${num$1(w)} 1` : `0 0 1 ${num$1(w)}`;
    const thousandths = Math.max(1, Math.round(w * 1e3));
    const align = vertical ? flip ? "xMaxYMid" : "xMinYMid" : flip ? "xMidYMin" : "xMidYMax";
    const image = options.fit === "fill" ? fillLayer(box, body, vertical ? `max-aspect-ratio: ${thousandths}/1000` : `min-aspect-ratio: 1000/${thousandths}`, align) : svgUrl('width="100%" height="100%"', keptView(box, align, body));
    layers.push(`${image} 0 0 / 100% 100% no-repeat`);
  }
  if (typeof full === "string" && full) {
    const body = flip ? flipX(full, 1) : full;
    layers.push(
      `${svgUrl('viewBox="0 0 1 1" preserveAspectRatio="none"', vertical ? body : turn(body, 1))} 0 0 / 100% 100% no-repeat`
    );
  }
  return layers;
}
function repeatCount(value) {
  const n = typeof value === "string" ? Number(value) : value;
  return typeof n === "number" && Number.isInteger(n) && n >= 1 ? Math.min(n, 100) : 1;
}
function startAngle(value) {
  const n = typeof value === "string" && value.trim() !== "" ? Number(value) : value;
  return typeof n === "number" && Number.isFinite(n) ? n : 0;
}
function applyColourOptions(bands, { mirror, repeat }) {
  const mirrored = mirror ? mirrorBands(bands) : bands;
  const times = repeatCount(repeat);
  return times > 1 ? repeatBands(mirrored, times) : mirrored;
}
function stripeStops(colours, options = {}) {
  if (!Array.isArray(colours) || colours.length === 0) return void 0;
  const cleaned = colours.map((c) => typeof c === "string" ? c.trim() : "");
  if (!cleaned.every(isSafeColour)) return void 0;
  const size = 100 / cleaned.length;
  const bands = cleaned.map((colour, i) => ({ colour, start: i * size, end: (i + 1) * size }));
  return formatBands(applyColourOptions(bands, options));
}
function mirrorStops(colourStops) {
  return formatBands(mirrorBands(parseBands(colourStops)));
}
const stops = {
  lgbt: "#e00 16.66%, #f80 16.66% 33.33%, #fe0 33.33% 50%, #082 50% 66.66%, #05f 66.66% 83.33%, #708 83.33%",
  gay: "#097 20%, #aec 20% 40%, #fff 40% 60%, #7be 60% 80%, #427 80%",
  "gay-7bars": "#097 14.29%, #2da 14.29% 28.57%, #aec 28.57% 42.86%, #fff 42.86% 57.14%, #7be 57.14% 71.43%, #54c 71.43% 85.71%, #427 85.71%",
  lesbian: "#d30 20%, #f95 20% 40%, #fff 40% 60%, #d6a 60% 80%, #a06 80%",
  "lesbian-7bars": "#d30 14.29%, #e72 14.29% 28.57%, #f95 28.57% 42.86%, #fff 42.86% 57.14%, #d6a 57.14% 71.43%, #b59 71.43% 85.71%, #a06 85.71%",
  bi: "#d07 37.5%, #959 37.5% 62.5%, #03a 62.5%",
  pan: "#f28 33.33%, #fd0 33.33% 66.66%, #2bf 66.66%",
  ace: "#000 25%, #aaa 25% 50%, #fff 50% 75%, #808 75%",
  aro: "#3a4 20%, #ad7 20% 40%, #fff 40% 60%, #bbb 60% 80%, #000 80%",
  demi: "#000 20%, #fff 20% 40%, #808 40% 60%, #fff 60% 80%, #000 80%",
  trans: "#6cf 20%, #fab 20% 40%, #fff 40% 60%, #fab 60% 80%, #6cf 80%",
  enby: "#ff3 25%, #fff 25% 50%, #95d 50% 75%, #222 75%",
  // Rainbow variants
  "lgbt-1978": stripeStops(["#ff69b4", "#ff0000", "#ff8e00", "#ffff00", "#008e00", "#00c0c0", "#400098", "#8e008e"]),
  philadelphia: stripeStops(["#000000", "#784f17", "#e40303", "#ff8c00", "#ffed00", "#008026", "#004dff", "#750787"]),
  // Orientations
  aroace: stripeStops(["#e28c00", "#eccd00", "#ffffff", "#62aedc", "#203856"]),
  abrosexual: stripeStops(["#75ca91", "#b3e4c7", "#ffffff", "#e695b5", "#d9446a"]),
  graysexual: stripeStops(["#740194", "#aeb1aa", "#ffffff", "#aeb1aa", "#740194"]),
  omnisexual: stripeStops(["#fe9ace", "#ff53bf", "#200044", "#6760fe", "#8ea6ff"]),
  polysexual: stripeStops(["#f714ba", "#01d66a", "#1594f6"]),
  // Gender identities
  agender: stripeStops(["#000000", "#bcc4c7", "#ffffff", "#b7f684", "#ffffff", "#bcc4c7", "#000000"]),
  bigender: stripeStops(["#c479a2", "#eda5cd", "#d6c7e8", "#ffffff", "#d6c7e8", "#9ac7e8", "#6d82d1"]),
  demiboy: stripeStops(["#7f7f7f", "#c4c4c4", "#9ad9eb", "#ffffff", "#9ad9eb", "#c4c4c4", "#7f7f7f"]),
  demigirl: stripeStops(["#7f7f7f", "#c4c4c4", "#fdadc8", "#ffffff", "#fdadc8", "#c4c4c4", "#7f7f7f"]),
  genderfluid: stripeStops(["#ff75a2", "#ffffff", "#be18d6", "#000000", "#333ebd"]),
  genderqueer: stripeStops(["#b57edc", "#ffffff", "#4a8123"]),
  // Lesbian and gay communities
  "lesbian-sappho": stripeStops(["#663399", "#ff6699", "#ffcc33", "#66cc33"]),
  butch: stripeStops(["#d62c00", "#f07528", "#ff9b57", "#fffcee", "#ffcd88", "#ffad09", "#a16f00"]),
  femme: stripeStops(["#8c25ac", "#a359bc", "#c383d7", "#ffffff", "#e8bfe9", "#cf72c2", "#a02b96"]),
  // More orientations
  "ace-spectrum": stripeStops(["#151847", "#7657ae", "#da92b4", "#ffeced"]),
  alloace: stripeStops(["#d50000", "#f85858", "#ffffff", "#800080"]),
  "oriented-aroace": stripeStops(["#161639", "#7ea2b6", "#ffffff", "#36aea0"]),
  androsexual: stripeStops(["#00ccff", "#603524", "#b99ae0"]),
  gynesexual: stripeStops(["#f5a9b8", "#8f3f2b", "#5b943a"]),
  bicurious: stripeStops(["#f124f7", "#f124f7", "#faa3fc", "#fdc6fd", "#ffffff", "#ffffff", "#c6e0fd", "#76b5fa", "#2d8cf7", "#2d8cf7"]),
  ceterosexual: stripeStops(["#fcf980", "#169c47", "#ffffff", "#000000"]),
  cupiosexual: stripeStops(["#9e9e9e", "#c8bce7", "#ffffff", "#fdb0da"]),
  fraysexual: stripeStops(["#3d69b3", "#9ae6dc", "#ffffff", "#636363"]),
  monosexual: stripeStops(["#b65ab6", "#b65ab6", "#ca88ca", "#ca88ca", "#d6a3d6", "#d6a3d6", "#ffffff", "#ffd509", "#646464", "#646464", "#444444", "#444444", "#000000", "#000000"]),
  multisexual: stripeStops(["#724dc9", "#ffffff", "#9eefff", "#ff3d9b"]),
  pomosexual: stripeStops(["#ffaec9", "#ffc6de", "#ffffff", "#e8cdff", "#ffffff", "#ffc6de", "#ffaec9"]),
  queer: stripeStops(["#000000", "#99d9ea", "#00a2e8", "#b5e61d", "#ffffff", "#ffc90e", "#fd6666", "#ffaec9", "#000000"]),
  queerhet: stripeStops(["#4d8592", "#6dcb99", "#717e6d", "#d8c686", "#b86962"]),
  "straight-queer": stripeStops(["#90488c", "#f978e6", "#fbc4fd", "#ffffff", "#cfcfcf", "#6c6c6c", "#010101"]),
  unlabeled: stripeStops(["#e6f9e3", "#fdfdfb", "#deeff9", "#fae1c2"]),
  // Romantic orientations
  "aro-spectrum": stripeStops(["#3f9f52", "#97cf7c", "#f2fccf", "#186264", "#052127"]),
  aroflux: stripeStops(["#d5205c", "#eb736f", "#efe6b0", "#a9d275", "#3ca648"]),
  aroaceflux: stripeStops(["#f8575d", "#fe7c85", "#ffcde5", "#6b8fd5", "#3b3f94"]),
  "angled-aroace": stripeStops(["#ffdb4d", "#fef297", "#faffb8", "#eae2cc", "#2d1700"]),
  alloaro: stripeStops(["#3da542", "#a7d379", "#ffffff", "#fae34b", "#e8b901"]),
  autoromantic: stripeStops(["#93d2e4", "#93d2e4", "#93d2e4", "#3fa342", "#3fa342", "#7b7b7b", "#7b7b7b", "#7b7b7b"]),
  cupioromantic: stripeStops(["#fca9a3", "#fdc5c0", "#ffffff", "#c8bfe6", "#a0a0a0"]),
  desinoromantic: stripeStops(["#ff93ff", "#4b4b4b", "#94fea1"]),
  frayromantic: stripeStops(["#636363", "#bababa", "#ffffff", "#94e7d2", "#226c90"]),
  grayromantic: stripeStops(["#2da038", "#b0b2af", "#ffffff", "#b0b2af", "#2da038"]),
  lithromantic: stripeStops(["#e94a53", "#f79f5f", "#f9f746", "#ffffff", "#2a2a2a"]),
  quoiromantic: stripeStops(["#000000", "#ffffff", "#97de30", "#4dcfe4"]),
  // More gender identities
  androgyne: stripeStops(["#000000", "#bbe5f5", "#ffffff", "#a793e7", "#ffffff", "#f8bbe5", "#000000"]),
  aporagender: stripeStops(["#f37cca", "#e1bdf0", "#fff982", "#e1bdf0", "#7bbbdd"]),
  "bigender-5bars": stripeStops(["#ed78aa", "#fdf44d", "#ffffff", "#ae6dbe", "#719ee3"]),
  boyflux: stripeStops(["#d6e9f9", "#6fabf5", "#02366f", "#9fedaa", "#02366f", "#6fabf5", "#d6e9f9"]),
  girlflux: stripeStops(["#f8e7d6", "#f3526b", "#bf0310", "#e8c586", "#bf0310", "#f3526b", "#f8e7d6"]),
  demigender: stripeStops(["#7f7f7f", "#c3c3c3", "#fbff74", "#ffffff", "#fbff74", "#c3c3c3", "#7f7f7f"]),
  demiflux: stripeStops(["#7f7f7f", "#dadada", "#ffb3b8", "#f5f691", "#9ddaec", "#dadada", "#7f7f7f"]),
  "gender-neutral": stripeStops(["#fff433", "#ffffff", "#c0f78e", "#23b14e"]),
  "gender-nonconforming": stripeStops(["#8b17b3", "#8b17b3", "#ffffff", "#8b17b3", "#8b17b3"]),
  genderfae: stripeStops(["#97c3a5", "#c3deae", "#f9facd", "#ffffff", "#fca2c4", "#db8ae4", "#a97edd"]),
  genderfaun: stripeStops(["#fcc689", "#fff09d", "#fbf9cc", "#ffffff", "#8ededa", "#8bacde", "#9781eb"]),
  genderflor: stripeStops(["#96c3a4", "#c2deae", "#f9face", "#ffffff", "#faf9cd", "#fff09b", "#fcc688"]),
  genderflux: stripeStops(["#f47695", "#f1a3b9", "#cecece", "#7be0f7", "#3ecdfa", "#fef48c"]),
  graygender: stripeStops(["#bfbebe", "#bfbebe", "#bfbebe", "#bfbebe", "#ffffff", "#082384", "#082384", "#082384", "#082384", "#ffffff", "#515151", "#515151", "#515151", "#515151"]),
  maverique: stripeStops(["#fff344", "#ffffff", "#f49622"]),
  multigender: stripeStops(["#3f47cd", "#00a3e8", "#fa7f27", "#00a3e8", "#3f47cd"]),
  neutrois: stripeStops(["#ffffff", "#2f9c1d", "#000000"]),
  "nonbinary-boy": stripeStops(["#0076a3", "#00a97f", "#f9e068", "#ffffff", "#f9e068", "#00a97f", "#0076a3"]),
  "nonbinary-girl": stripeStops(["#e64967", "#f57d58", "#f3d95c", "#ffffff", "#f3d95c", "#f57d58", "#e64967"]),
  pangender: stripeStops(["#fff798", "#feddcc", "#ffebfc", "#ffffff", "#ffebfc", "#feddcc", "#fff798"]),
  polygender: stripeStops(["#000000", "#939393", "#ed94c5", "#f5ed81", "#64bbe6"]),
  trigender: stripeStops(["#ff95c5", "#9580ff", "#67d967", "#9580ff", "#ff95c5"]),
  transfeminine: stripeStops(["#73deff", "#ffe0ed", "#ffb5d5", "#ff8cbe", "#ffb5d5", "#ffe0ed", "#73deff"]),
  "transfeminine-5bars": stripeStops(["#fc81c8", "#bd0d61", "#fbc6ff", "#bd0d61", "#fc81c8"]),
  transmasculine: stripeStops(["#ff8abe", "#cdf5ff", "#99ebff", "#74dfff", "#99ebff", "#cdf5ff", "#ff8abe"]),
  "transmasculine-5bars": stripeStops(["#00a2e8", "#1c0697", "#c0f4fe", "#1c0697", "#00a2e8"]),
  waria: stripeStops(["#cf0822", "#000000", "#fdb1c6", "#fbc129", "#61350b", "#ffffff"]),
  // With triangles, chevrons or circles (see `overlays` below). Geometry and colours from the
  // SVGs in the LGBTQIA+ Wiki pride flag gallery.
  progress: stripeStops(["#e40303", "#ff8c00", "#ffed00", "#008026", "#004dff", "#750787"]),
  "progress-intersex": stripeStops(["#e22016", "#f28917", "#efe524", "#78b82a", "#2c58a4", "#6d2380"]),
  intersex: stripeStops(["#ffd800"]),
  intergender: stripeStops(["#910dc1", "#910dc1", "#910dc1", "#ffe550", "#ffe550", "#910dc1", "#910dc1", "#910dc1"]),
  demisexual: stripeStops([...Array(5).fill("#ffffff"), "#6e0070", "#6e0070", ...Array(5).fill("#d2d2d2")]),
  demiromantic: stripeStops([...Array(5).fill("#ffffff"), "#338a37", "#338a37", ...Array(5).fill("#d2d2d2")]),
  aegosexual: stripeStops(["#800080"]),
  aegoromantic: stripeStops(["#087d16"]),
  polyamorous: stripeStops(["#009fe3", "#e50051", "#340c46"]),
  ally: stripeStops(["#000000", "#ffffff", "#000000", "#ffffff", "#000000", "#ffffff"]),
  "queer-chevron": stripeStops(["#fcf5ec"]),
  "lesbian-labrys": stripeStops(["#993399"]),
  mogai: stripeStops(["#ffffff"]),
  xenogender: stripeStops(["#fc6692", "#fd9998", "#feb782", "#fcfea6", "#84bbff", "#9d85ff", "#a42ffe"]),
  neurogender: stripeStops(["#de2d48", "#beda57", "#b1f3de", "#942d98"])
};
const aliases = {
  bisexual: "bi",
  pansexual: "pan",
  asexual: "ace",
  aromantic: "aro",
  transgender: "trans",
  "non-binary": "enby",
  nonbinary: "enby",
  greysexual: "graysexual",
  "asexual-spectrum": "ace-spectrum",
  "aromantic-spectrum": "aro-spectrum",
  greyromantic: "grayromantic",
  greygender: "graygender",
  "gender-creative": "gender-nonconforming",
  "progress-pride": "progress",
  "intersex-inclusive": "progress-intersex",
  polyamory: "polyamorous"
};
const flagStops = stops;
const { chevron, polygon, circle, ring, path, sector, stroke } = shapes;
const star = (colour, cx, cy, outer, inner, down = false) => polygon(
  colour,
  Array.from({ length: 10 }, (_, i) => {
    const r = i % 2 ? inner : outer;
    const a = (i * 36 + (down ? 180 : 0)) * Math.PI / 180;
    return [cx + r * Math.sin(a), cy - r * Math.cos(a)];
  })
);
const h42 = (v) => +(v / 42).toFixed(4);
const scaled = (w, h, points) => points.map(([x, y]) => [x / w, y / h]);
const aegoShapes = [
  polygon("#000000", scaled(40, 24, [[0, 6], [0, 0], [20, 24], [40, 0], [40, 6]])),
  polygon("#ffffff", scaled(40, 24, [[0, 6], [40, 6], [40, 18], [0, 18]])),
  polygon("#959595", scaled(40, 24, [[0, 12], [0, 6], [5, 6], [15, 18], [25, 18], [35, 6], [40, 6], [40, 12]]))
].join("");
const num = (v) => String(+v.toFixed(4));
const labrysBlade = (side) => {
  const x = (v) => num(v * side);
  return `M${x(0.015)} -0.17Q${x(0.1)} -0.17 ${x(0.19)} -0.27Q${x(0.25)} -0.12 ${x(0.19)} 0.03Q${x(0.1)} -0.07 ${x(0.015)} -0.07Z`;
};
const flagOverlays = {
  progress: {
    hoist: [
      chevron("#000000", 960 / 3810, 2864 / 3810),
      chevron("#613915", 480 / 3810, 2384 / 3810),
      chevron("#74d7ee", 0, 1912 / 3810),
      chevron("#ffafc8", -480 / 3810, 1420 / 3810),
      chevron("#ffffff", -960 / 3810, 950 / 3810)
    ].join(""),
    hoistWidth: 2864 / 3810
  },
  "progress-intersex": {
    hoist: [
      chevron("#000000", 315 / 762, 668 / 762),
      chevron("#945516", 241 / 762, 594 / 762),
      chevron("#7bcce5", 168 / 762, 521 / 762),
      chevron("#f4aec8", 95 / 762, 448 / 762),
      chevron("#ffffff", 22 / 762, 374 / 762),
      chevron("#fdd817", -55 * 301 / 326 / 762, 301 / 762),
      ring("#66338b", 111 / 762, 0.5, 80 / 762, 19 / 762)
    ].join(""),
    hoistWidth: 668 / 762
  },
  intersex: { center: ring("#7902aa", 0, 0, 0.237, 0.1007), centerWidth: 0.575 },
  intergender: { center: ring("#ffffff", 0, 0, 39 / 120, 12 / 120), centerWidth: 0.75 },
  demisexual: { hoist: chevron("#000000", 0, 153 / 240), hoistWidth: 153 / 240 },
  demiromantic: { hoist: chevron("#000000", 0, 153 / 240), hoistWidth: 153 / 240 },
  aegosexual: { full: aegoShapes },
  aegoromantic: { full: aegoShapes },
  polyamorous: {
    hoist: [
      polygon("#ffffff", [[0, 1], [0, 0], [12 / 36, 0], [24 / 36, 12 / 36]]),
      circle("#fcbf00", 8.65685 / 36, 9 / 36, 4 / 36),
      circle("#fcbf00", 8.65685 / 36, 15 / 36, 4 / 36),
      polygon("#fcbf00", [[11.48528 / 36, 6.17157 / 36], [17.31371 / 36, 12 / 36], [11.48528 / 36, 17.82843 / 36], [10 / 36, 12 / 36]])
    ].join(""),
    hoistWidth: 24 / 36
  },
  ally: {
    full: [
      ["#750787", 0, 24, 36],
      ["#004dff", 3, 20, 33],
      ["#008026", 6, 16, 30],
      ["#ffed00", 9, 12, 27],
      ["#ff8c00", 12, 8, 24],
      ["#e40303", 15, 4, 21]
    ].map(([c, x1, y, x2]) => polygon(c, scaled(36, 24, [[x1, y], [18, 0], [x2, y]]))).concat(
      polygon("#ffffff", scaled(36, 24, [[12, 24], [18, 16], [24, 24]])),
      polygon("#000000", scaled(36, 24, [[15, 20], [18, 16], [21, 20]]))
    ).join("")
  },
  "lesbian-labrys": {
    center: [
      // Inverted triangle, from the wiki SVG: top edge at 18.52 and tip at 140.27 on a 158.8 high flag
      polygon("#000000", [[-70.137 / 158.8, (18.52 - 79.4) / 158.8], [70.137 / 158.8, (18.52 - 79.4) / 158.8], [0, (140.27 - 79.4) / 158.8]]),
      path("#ffffff", "M-0.012 -0.21H0.012V0.26H-0.012Z"),
      path("#ffffff", labrysBlade(1)),
      path("#ffffff", labrysBlade(-1))
    ].join(""),
    centerWidth: 0.884
  },
  mogai: {
    // Two rings of twelve segments each, clockwise from the top, from the wiki SVG (42 high)
    center: [
      ...["#bc57b4", "#754efb", "#5680e7", "#30ddef", "#58d9ba", "#3cfe57", "#9fee43", "#fff729", "#fece33", "#fba23e", "#f87b4a", "#f65156"].map((colour, i) => sector(colour, 0, 0, 12.6584 / 42, 16.8779 / 42, i * 30, (i + 1) * 30)),
      ...["#242424", "#494949", "#6e6e6e", "#929292", "#b6b6b6", "#dbdbdb", "#b6b6b6", "#929292", "#6e6e6e", "#494949", "#242424", "#000000"].map((colour, i) => sector(colour, 0, 0, 8.439 / 42, 12.6584 / 42, i * 30, (i + 1) * 30))
    ].join(""),
    centerWidth: 0.804
  },
  xenogender: {
    // The symbol of the asteroid 7 Iris: four arcs on a base line around a star. Drawn for this
    // package after the proportions of Roswell's design in the wiki SVG (70 x 42).
    center: [
      ...[15.24, 12.94, 10.59, 8.46].map(
        (ry) => stroke("#ffffff", h42(1.1), `M${-h42(ry * 1.22)} ${h42(7.16)}A${h42(ry * 1.22)} ${h42(ry)} 0 0 1 ${h42(ry * 1.22)} ${h42(7.16)}`)
      ),
      polygon("#ffffff", [[-h42(19.09), h42(7.16)], [h42(19.09), h42(7.16)], [h42(19.09), h42(8.49)], [-h42(19.09), h42(8.49)]]),
      star("#ffffff", 0, h42(3.02), h42(4.09), h42(2.05), true)
    ].join(""),
    centerWidth: 0.935
  },
  neurogender: {
    // An infinity sign across the flag, drawn for this package after the wiki SVG's proportions
    center: stroke(
      "#393939",
      0.12,
      "M0 0C-0.15 -0.2 -0.3 -0.295 -0.45 -0.295C-0.62 -0.295 -0.77 -0.17 -0.77 0C-0.77 0.17 -0.62 0.295 -0.45 0.295C-0.3 0.295 -0.15 0.2 0 0C0.15 -0.2 0.3 -0.295 0.45 -0.295C0.62 -0.295 0.77 -0.17 0.77 0C0.77 0.17 0.62 0.295 0.45 0.295C0.3 0.295 0.15 0.2 0 0Z"
    ),
    centerWidth: 1.66
  },
  "queer-chevron": {
    full: [
      polygon("#bb7fc7", scaled(36, 24, [[18, 15.25], [0, 8.5], [0, 4.75], [18, 11.5], [36, 4.75], [36, 8.5]])),
      polygon("#68436a", scaled(36, 24, [[18, 21.25], [0, 14.5], [0, 10.75], [18, 17.5], [36, 10.75], [36, 14.5]]))
    ].join("")
  }
};
const flagAliases = aliases;
const baseFlags = Object.keys(stops);
const flagNames = [...baseFlags, ...Object.keys(aliases)];
function resolveFlag(flag) {
  if (typeof flag !== "string") return void 0;
  if (Object.prototype.hasOwnProperty.call(stops, flag)) return flag;
  return Object.prototype.hasOwnProperty.call(aliases, flag) ? aliases[flag] : void 0;
}
function parseFlag(text) {
  const trimmed = text.trim();
  if (trimmed.startsWith("{")) {
    try {
      const spec = JSON.parse(trimmed);
      if (spec && Array.isArray(spec.stripes)) return spec;
    } catch {
    }
    return trimmed;
  }
  if (!text.includes(",")) return trimmed;
  const colours = [];
  let depth = 0;
  let current = "";
  for (const ch of text) {
    if (ch === "(") depth++;
    else if (ch === ")") depth = Math.max(0, depth - 1);
    if (ch === "," && depth === 0) {
      colours.push(current.trim());
      current = "";
    } else current += ch;
  }
  colours.push(current.trim());
  return colours.filter(Boolean);
}
const orientationAngles = {
  horizontal: "0.25turn",
  vertical: "0.5turn"
};
const conicStarts = {
  horizontal: 270,
  vertical: 0
};
const columnFlags = /* @__PURE__ */ new Set(["neurogender"]);
const columnAngles = {
  horizontal: "0turn",
  vertical: "0.25turn"
};
function parts(flag) {
  if (Array.isArray(flag)) return { colourStops: stripeStops(flag), columns: false };
  if (flag && typeof flag === "object") {
    const spec = flag;
    return { colourStops: stripeStops(spec.stripes), overlay: spec.overlay, columns: spec.columns === true };
  }
  const base = resolveFlag(flag);
  return { colourStops: base && stops[base], overlay: base && flagOverlays[base], columns: Boolean(base && columnFlags.has(base)) };
}
function hasColumns(flag) {
  return parts(flag).columns;
}
function supportsPattern(flag) {
  const { colourStops, overlay } = parts(flag);
  return Boolean(colourStops) && !(overlay == null ? void 0 : overlay.hoist) && !(overlay == null ? void 0 : overlay.full);
}
function resolvePattern(flag, pattern) {
  if (pattern !== "conic") return "stripes";
  return supportsPattern(flag) ? pattern : "stripes";
}
function flagColours(flag, options = {}) {
  const { colourStops } = parts(flag);
  if (!colourStops) return void 0;
  if (!options.mirror && repeatCount(options.repeat) === 1) return colourStops;
  return formatBands(applyColourOptions(parseBands(colourStops), options));
}
function conicFrom(orientation = "horizontal", start = 0) {
  const base = conicStarts[orientation === "vertical" ? "vertical" : "horizontal"];
  return `${+(base + startAngle(start)).toFixed(2)}deg`;
}
function flagGradient(flag, orientation = "horizontal", options = {}) {
  const colours = flagColours(flag, options);
  if (!colours) return void 0;
  const { overlay, columns } = parts(flag);
  const resolved = orientation === "vertical" ? "vertical" : "horizontal";
  const gradient = resolvePattern(flag, options.pattern) === "conic" ? `conic-gradient(from ${conicFrom(resolved, options.start ?? 0)}, ${colours})` : `linear-gradient(${(columns ? columnAngles : orientationAngles)[resolved]}, ${colours})`;
  return [...overlayLayers(overlay, resolved, options), gradient].join(", ");
}
function prideflagState({ flag, orientation, label, pattern, mirror, repeat, start, fit, flip }) {
  const resolved = orientation === "vertical" ? "vertical" : "horizontal";
  const drawn = resolvePattern(flag, pattern);
  const mirrored = mirror === true || mirror === "";
  const times = repeatCount(repeat);
  const degrees = startAngle(start);
  const fitted = fit === "fill" ? "fill" : "contain";
  const flipped = flip === true || flip === "";
  const name = typeof flag === "string" ? flag : flag ? "custom" : "";
  const data = { "data-flag": name, "data-orientation": resolved };
  if (drawn !== "stripes") data["data-pattern"] = drawn;
  if (mirrored) data["data-mirror"] = "";
  return {
    name,
    background: flagGradient(flag, resolved, { pattern: drawn, mirror: mirrored, repeat: times, start: degrees, fit: fitted, flip: flipped }),
    orientation: resolved,
    pattern: drawn,
    mirror: mirrored,
    repeat: times,
    start: degrees,
    fit: fitted,
    flip: flipped,
    aria: label ? { role: "img", "aria-label": label } : { "aria-hidden": "true" },
    data
  };
}
function buildCss() {
  const names = (flag) => [
    flag,
    ...Object.keys(flagAliases).filter((alias) => flagAliases[alias] === flag)
  ];
  const linear = "linear-gradient(var(--prideflag-angle), var(--prideflag-colours))";
  const rules = baseFlags.map((flag) => {
    const selectors = (suffix = "") => names(flag).map((name) => `.prideflag[data-flag="${name}"]${suffix}`).join(",\n");
    const overlay = flagOverlays[flag];
    const columns = columnFlags.has(flag);
    const angle = (orientation) => columns ? `
  --prideflag-angle: ${columnAngles[orientation]};` : "";
    const stops2 = `  --prideflag-stops: ${flagStops[flag]};
  --prideflag-stops-mirror: ${mirrorStops(flagStops[flag])};${angle("horizontal")}`;
    if (!overlay && !columns) return `${selectors()} {
${stops2}
}`;
    const vertical = [angle("vertical").trim(), overlay ? `--prideflag-overlay: ${overlayLayers(overlay, "vertical").join(", ")};` : ""].filter(Boolean).map((line) => `  ${line}`).join("\n");
    const out = [
      `${selectors()} {
${stops2}${overlay ? `
  --prideflag-overlay: ${overlayLayers(overlay, "horizontal").join(", ")};` : ""}
}`,
      `${selectors('[data-orientation="vertical"]')} {
${vertical}
}`
    ];
    if (!overlay) return out.join("\n\n");
    if (overlay.hoist || overlay.full) out.push(`${selectors("[data-pattern]")} {
  background: var(--prideflag-overlay), ${linear};
}`);
    return out.join("\n\n");
  });
  return [
    "/* prideflag. Generated from src/flags.ts by `pnpm build`; do not edit. */",
    [
      ".prideflag {",
      `  --prideflag-angle: ${orientationAngles.horizontal};`,
      `  --prideflag-from: ${conicStarts.horizontal}deg;`,
      "  --prideflag-start: 0deg;",
      "  --prideflag-overlay: none;",
      "  --prideflag-colours: var(--prideflag-stops);",
      `  background: var(--prideflag-overlay), ${linear};`,
      "}"
    ].join("\n"),
    `.prideflag[data-orientation="vertical"] {
  --prideflag-angle: ${orientationAngles.vertical};
  --prideflag-from: ${conicStarts.vertical}deg;
}`,
    ".prideflag[data-mirror] {\n  --prideflag-colours: var(--prideflag-stops-mirror);\n}",
    '.prideflag[data-pattern="conic"] {\n  background: var(--prideflag-overlay), conic-gradient(from calc(var(--prideflag-from) + var(--prideflag-start)), var(--prideflag-colours));\n}',
    ...rules
  ].join("\n\n") + "\n";
}
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "Prideflag",
  props: {
    flag: {},
    orientation: { default: "horizontal" },
    label: { default: void 0 },
    pattern: { default: "stripes" },
    mirror: { type: Boolean, default: false },
    repeat: { default: 1 },
    start: { default: 0 },
    fit: { default: "contain" },
    flip: { type: Boolean, default: false }
  },
  setup(__props) {
    const props = __props;
    const state = computed(() => prideflagState(props));
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", mergeProps({ class: "prideflag" }, { ...state.value.data, ...state.value.aria }, {
        style: { background: state.value.background }
      }), null, 16);
    };
  }
});
const PrideflagPlugin = {
  install(app) {
    app.component("Prideflag", _sfc_main);
  }
};
export {
  _sfc_main as Prideflag,
  PrideflagPlugin,
  baseFlags,
  buildCss,
  columnAngles,
  columnFlags,
  conicFrom,
  conicStarts,
  _sfc_main as default,
  flagAliases,
  flagColours,
  flagGradient,
  flagNames,
  flagOverlays,
  flagStops,
  hasColumns,
  mirrorStops,
  orientationAngles,
  overlayLayers,
  parseFlag,
  prideflagState,
  repeatCount,
  resolveFlag,
  resolvePattern,
  shapes,
  startAngle,
  stripeStops,
  supportsPattern
};
