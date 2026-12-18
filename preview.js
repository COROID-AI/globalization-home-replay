const byId = (id) => document.getElementById(id);
const load = async (path) => {
  const response = await fetch(path, { cache: "no-store" });
  if (!response.ok) throw Error(path);
  return response.json();
};
function flatten(tree, base = "", out = new Map()) {
  for (const [key, val] of Object.entries(tree)) {
    const path = base ? base + "." + key : key;
    if (typeof val === "string") out.set(path, val);
    else if (val && typeof val === "object") flatten(val, path, out);
  }
  return out;
}
const market = byId("market"),
  room = byId("room");
const locales = ["en-US", ...(await load("./markets.json"))];
for (const code of locales)
  market.add(
    new Option(
      new Intl.DisplayNames(code, { type: "language" }).of(code) +
        " (" +
        code +
        ")",
      code,
    ),
  );
const source = flatten(await load("./locales/en-US.json"));
const candidate = new URLSearchParams(location.search).get("market");
if (locales.includes(candidate)) market.value = candidate;
let target,
  locale,
  deg = 21.5,
  limit = 35,
  failed = false,
  revision = 0;
function temperature() {
  const fahrenheit = locale === "en-US";
  byId("temp").textContent = new Intl.NumberFormat(locale, {
    style: "unit",
    unit: fahrenheit ? "fahrenheit" : "celsius",
    maximumFractionDigits: 1,
  }).format(fahrenheit ? deg * 1.8 + 32 : deg);
  room.style.setProperty("--level", ((deg - 15) * 280) / 15 + "deg");
  byId("minus").disabled = deg <= 15;
  byId("plus").disabled = deg >= 30;
}
function translated(el, key) {
  const missing = !target.get(key)?.trim();
  el.classList.toggle("missing", missing);
  el.textContent = missing ? source.get(key) : target.get(key);
  el.lang = missing ? "en-US" : locale;
}
const add = (parent, tag, text = "") => {
  let el = document.createElement(tag);
  el.textContent = text;
  parent.append(el);
  return el;
};
function updateRows() {
  const query = byId("filter").value.toLowerCase().trim(),
    rows = byId("rows");
  const items = [...source].filter(
    ([key, en]) =>
      !query ||
      [key, en, target.get(key)].some((x) => x?.toLowerCase().includes(query)),
  );
  rows.replaceChildren();
  for (const [key, en] of items.slice(0, limit)) {
    const row = add(rows, "article");
    add(row, "small", key);
    add(row, "div", en);
    const cell = add(row, "div");
    cell.dir = room.dir;
    translated(cell, key);
  }
  byId("more").hidden = items.length <= limit;
  const gaps = items.filter(([key]) => !target.get(key)?.trim()).length;
  byId("count").textContent =
    (failed ? "Catalog unavailable. " : "") +
    items.length.toLocaleString("en-US") +
    " matches. " +
    gaps.toLocaleString("en-US") +
    " English fallbacks, marked with a dotted underline.";
}
async function render() {
  const seq = ++revision,
    code = market.value;
  let data;
  try {
    data = flatten(await load("locales/" + code + ".json"));
  } catch {
    data = null;
  }
  if (seq !== revision) return;
  locale = code;
  failed = data === null;
  target = data ?? new Map();
  room.dir = /^(ar|he)-/.test(code) ? "rtl" : "ltr";
  room.lang = code;
  byId("today").textContent = new Intl.DateTimeFormat(code, {
    dateStyle: "full",
    timeZone: "UTC",
  }).format(new Date("2026-10-17T12:00Z"));
  byId("energy").textContent =
    new Intl.NumberFormat(code).format(1234.5) + " kWh";
  byId("devices").replaceChildren();
  for (const key of [
    "panel.security",
    "panel.history",
    "panel.config",
    "panel.maintenance",
  ])
    add(byId("devices"), "span").dataset.key = key;
  room
    .querySelectorAll("[data-key]")
    .forEach((el) => translated(el, el.dataset.key));
  temperature();
  limit = 35;
  updateRows();
}
byId("minus").onclick = () => {
  deg = Math.max(15, deg - 0.5);
  temperature();
};
byId("plus").onclick = () => {
  deg = Math.min(30, deg + 0.5);
  temperature();
};
byId("filter").oninput = () => {
  limit = 35;
  updateRows();
};
byId("more").onclick = () => {
  limit += 100;
  updateRows();
};
market.onchange = () => {
  history.replaceState(null, "", "?market=" + market.value);
  render();
};
await render();
