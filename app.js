(function () {
  "use strict";

  const data = window.WISHLIST || { items: [] };
  const items = (data.items || []).map((item, i) => ({ ...item, _order: i }));
  const $ = (id) => document.getElementById(id);

  // ---------- Intro ----------
  if (data.title) {
    $("title").textContent = data.title;
    document.title = data.title;
  }
  $("subtitle").textContent = data.subtitle || "";
  if (data.footnote) $("footnote").textContent = data.footnote;

  (function countdown() {
    const now = new Date();
    const y = now.getFullYear();
    if (now.getMonth() === 11 && now.getDate() === 25) return ($("countdown").textContent = "Merry Christmas.");
    let target = new Date(y, 11, 25);
    if (now > target) target = new Date(y + 1, 11, 25);
    const days = Math.round((target - new Date(y, now.getMonth(), now.getDate())) / 86400000);
    $("countdown").textContent = days === 1 ? "Christmas is tomorrow." : `${days} days to go.`;
  })();

  // ---------- Helpers ----------
  function el(tag, cls, text) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function store(link) {
    try { return new URL(link).hostname.replace(/^www\./, ""); } catch (e) { return ""; }
  }

  // A drawn card for gift cards, and the fallback if a photo ever fails to load,
  // so no tile is ever left blank.
  function cardArt(item) {
    const c = item.card || { label: item.brand || item.name, kind: "" };
    const art = el("div", "card-art");
    art.style.setProperty("--card", c.color || "#1d1d1f");
    art.appendChild(el("span", "card-label", c.label));
    const kind = c.kind ?? (item.card ? "Gift card" : "");
    if (kind) art.appendChild(el("span", "card-kind", kind));
    return art;
  }

  function tile(item) {
    const t = el("div", "tile");
    if (item.image) {
      t.classList.add("has-img");
      if (item.bg) t.style.setProperty("--photo-bg", item.bg);
      if (item.fill) t.classList.add("fill");
      if (item.pad) t.classList.add("pad");
      const img = new Image();
      img.src = item.image;
      img.alt = "";
      img.decoding = "async";
      // Fade each photo in once it has arrived, instead of letting it pop in.
      img.className = "loading";
      img.onload = () => img.classList.remove("loading");
      img.onerror = () => {
        t.classList.remove("has-img");
        t.style.removeProperty("--photo-bg");
        img.replaceWith(cardArt(item));
      };
      if (img.complete && img.naturalWidth) img.classList.remove("loading");
      t.appendChild(img);
    } else {
      t.appendChild(cardArt(item));
    }
    return t;
  }

  function actions(item) {
    const row = el("div", "actions");
    if (item.link) {
      const where = store(item.link);
      const label = where ? `View on ${where}` : "View item";
      for (const cls of ["buy", "link"]) {
        const a = el("a", cls, cls === "buy" ? label : "View");
        a.href = item.link;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.setAttribute("aria-label", `${item.name}: ${label} (opens in a new tab)`);
        row.appendChild(a);
      }
    }
    return row;
  }

  // ---------- Controls ----------
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const categories = ["All", ...new Set(items.map((i) => i.category).filter(Boolean))];
  let active = "All";
  const filters = $("filters");

  // The sliding highlight behind the chosen category, like an iOS segmented control.
  const thumb = el("span", "thumb");
  thumb.setAttribute("aria-hidden", "true");
  filters.appendChild(thumb);

  function moveThumb(instant) {
    const b = [...filters.querySelectorAll("button")].find((x) => x.textContent === active);
    if (!b) return;
    if (instant) thumb.style.transition = "none";
    thumb.style.width = `${b.offsetWidth}px`;
    thumb.style.transform = `translateX(${b.offsetLeft - 2}px)`;
    if (instant) requestAnimationFrame(() => (thumb.style.transition = ""));
    // Keep the chosen category in view when the control scrolls sideways on phones.
    const left = b.offsetLeft, right = left + b.offsetWidth;
    if (left < filters.scrollLeft || right > filters.scrollLeft + filters.clientWidth) {
      filters.scrollTo({ left: left - 24, behavior: reduceMotion.matches ? "auto" : "smooth" });
    }
  }

  categories.forEach((cat) => {
    const b = el("button", "", cat);
    b.type = "button";
    b.setAttribute("aria-pressed", String(cat === active));
    b.addEventListener("click", () => {
      if (cat === active) return;
      active = cat;
      for (const c of filters.querySelectorAll("button")) c.setAttribute("aria-pressed", String(c.textContent === cat));
      moveThumb();
      // Crossfade the shelf to the new category where the browser supports it.
      if (document.startViewTransition && !reduceMotion.matches) {
        document.documentElement.classList.add("filtering");
        const t = document.startViewTransition(render);
        t.ready.catch(() => {});                       // a skipped transition is fine
        t.finished.finally(() => document.documentElement.classList.remove("filtering"));
      } else {
        render();
      }
    });
    filters.appendChild(b);
  });
  if (categories.length <= 2) filters.hidden = true;
  function edgeFade() {
    const max = filters.scrollWidth - filters.clientWidth;
    filters.classList.toggle("more-left", filters.scrollLeft > 2);
    filters.classList.toggle("more-right", filters.scrollLeft < max - 2);
  }
  filters.addEventListener("scroll", edgeFade, { passive: true });
  addEventListener("resize", edgeFade);
  if (document.fonts) document.fonts.ready.then(edgeFade);
  edgeFade();
  addEventListener("resize", () => moveThumb(true));
  if (document.fonts) document.fonts.ready.then(() => moveThumb(true));
  moveThumb(true);

  const byWanted = (a, b) => (b.priority || 0) - (a.priority || 0) || a._order - b._order;

  const bar = document.querySelector(".bar");
  const sentinel = document.createElement("div");
  bar.before(sentinel);
  new IntersectionObserver(([e]) => bar.classList.toggle("stuck", !e.isIntersecting)).observe(sentinel);

  // ---------- Shelf ----------
  function item(it) {
    const li = el("li", "item");
    li.appendChild(tile(it));
    const text = el("div", "text");
    if (it.brand) text.appendChild(el("p", "brand", it.brand));
    text.appendChild(el("h3", "", it.name));
    if (it.note) text.appendChild(el("p", "note", it.note));
    if (it.priority >= 3) text.appendChild(el("p", "wanted", "Most wanted"));
    text.appendChild(actions(it));
    li.appendChild(text);
    return li;
  }

  function group(title, list) {
    const section = el("section", "group");
    if (title) {
      const h = el("h2", "group-title", title);
      h.appendChild(el("span", "group-count", String(list.length)));
      section.appendChild(h);
      section.setAttribute("aria-label", title);
    }
    const ul = el("ul", "grid");
    ul.replaceChildren(...list.map(item));
    section.appendChild(ul);
    return section;
  }

  function render() {
    const list = items
      .filter((i) => active === "All" || i.category === active)
      .sort(byWanted);
    if (active === "All") {
      // Everything, grouped into quiet sections in the order the categories first appear.
      const groups = categories.slice(1)
        .map((cat) => [cat, list.filter((i) => i.category === cat)])
        .filter(([, l]) => l.length);
      $("shelf").replaceChildren(...groups.map(([cat, l]) => group(cat, l)));
    } else {
      $("shelf").replaceChildren(group("", list));
    }
    $("empty").hidden = list.length > 0;
  }
  render();
})();
