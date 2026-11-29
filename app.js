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

  // ---------- "Got it" marks ----------
  // Gift-givers can mark a gift as taken so nobody doubles up. Everything here is
  // hidden until a visitor opts in, so the list's owner never sees spoilers.
  // Claims live in a small Supabase table (setup steps are in the README).
  const cfg = data.claims || {};
  const claimsOn = Boolean(cfg.url && cfg.key);
  const owner = data.owner || "them";
  const local = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch (e) { /* private mode */ } },
  };
  const slug = (s) => s.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const idOf = (it) => it.id || slug(it.name);

  let giver = claimsOn && local.get("giver") === "1";
  let taken = new Set();
  let mine = new Set(JSON.parse(local.get("mine") || "[]"));
  let me = local.get("me");
  if (claimsOn && !me) {
    me = crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    local.set("me", me);
  }

  const api = (path, opts = {}) =>
    fetch(`${String(cfg.url).replace(/\/$/, "")}/rest/v1/${path}`, {
      ...opts,
      headers: { apikey: cfg.key, Authorization: `Bearer ${cfg.key}`, "Content-Type": "application/json", ...(opts.headers || {}) },
    });
  const saveMine = () => local.set("mine", JSON.stringify([...mine]));

  async function loadClaims() {
    const r = await api("claims?select=item_id");
    if (!r.ok) throw new Error(`load ${r.status}`);
    taken = new Set((await r.json()).map((x) => x.item_id));
    mine = new Set([...mine].filter((id) => taken.has(id)));
    saveMine();
  }

  async function claim(id) {
    const r = await api("claims", {
      method: "POST",
      headers: { Prefer: "return=minimal" },
      body: JSON.stringify({ item_id: id, claimed_by: me }),
    });
    if (r.status === 409) { taken.add(id); return "gone"; }   // someone got there first
    if (!r.ok) throw new Error(`claim ${r.status}`);
    taken.add(id); mine.add(id); saveMine();
    return "ok";
  }

  async function unclaim(id) {
    const r = await api("rpc/unclaim", { method: "POST", body: JSON.stringify({ p_item: id, p_by: me }) });
    if (!r.ok) throw new Error(`unclaim ${r.status}`);
    taken.delete(id); mine.delete(id); saveMine();
  }

  // The opt-in switch under the intro, and a one-line status.
  const giverBar = el("div", "giver");
  const giverBtn = el("button", "giver-toggle");
  giverBtn.type = "button";
  const giverStatus = el("p", "giver-status");
  giverStatus.setAttribute("aria-live", "polite");
  giverBar.append(giverBtn, giverStatus);
  if (claimsOn) document.querySelector(".intro").appendChild(giverBar);

  function paintGiver(message) {
    giverBtn.textContent = giver ? "Hide what's taken" : "Buying a gift? See what's taken";
    giverBtn.setAttribute("aria-pressed", String(giver));
    giverBtn.title = giver ? "" : `Shows which gifts are already spoken for. ${owner}, no peeking.`;
    const n = items.filter((i) => taken.has(idOf(i))).length;
    giverStatus.textContent = message || (giver ? (n ? `${n} of ${items.length} gifts are taken.` : "Nothing's taken yet.") : "");
    giverStatus.hidden = !giverStatus.textContent;
  }

  async function refresh() {
    try { await loadClaims(); paintGiver(); }
    catch (e) { paintGiver("Couldn't load what's taken. Check your connection and try again."); }
    render();
  }

  giverBtn.addEventListener("click", () => {
    giver = !giver;
    local.set("giver", giver ? "1" : null);
    paintGiver(giver ? "Loading…" : "");
    if (giver) refresh(); else render();
  });
  document.addEventListener("visibilitychange", () => { if (giver && !document.hidden) refresh(); });

  function claimRow(it, li) {
    const id = idOf(it);
    const row = el("div", "claim");
    const busy = (b, label) => { b.disabled = true; b.textContent = label; };
    if (mine.has(id)) {
      row.append(el("span", "claim-note", "You're getting this."));
      const undo = el("button", "claim-undo", "Undo");
      undo.type = "button";
      undo.addEventListener("click", async () => {
        busy(undo, "Undoing…");
        try { await unclaim(id); paintGiver(); } catch (e) { paintGiver("Couldn't undo that. Try again in a moment."); }
        li.replaceWith(item(it));
      });
      row.append(undo);
    } else if (taken.has(id)) {
      row.append(el("span", "claim-note", "Someone's getting this."));
    } else {
      const b = el("button", "claim-btn", "I'll get this");
      b.type = "button";
      b.setAttribute("aria-label", `I'll get ${it.name}`);
      b.addEventListener("click", async () => {
        busy(b, "Saving…");
        try {
          const result = await claim(id);
          paintGiver(result === "gone" ? `Someone just took ${it.name}.` : "");
        } catch (e) { paintGiver("Couldn't save that. Check your connection and try again."); }
        li.replaceWith(item(it));
      });
      row.append(b);
    }
    return row;
  }

  // ---------- Shelf ----------
  function item(it) {
    const li = el("li", "item");
    const t = tile(it);
    const isTaken = giver && taken.has(idOf(it));
    if (isTaken) {
      t.classList.add("taken");
      t.appendChild(el("span", "taken-label", mine.has(idOf(it)) ? "Yours" : "Taken"));
    }
    li.appendChild(t);
    const text = el("div", "text");
    if (it.brand) text.appendChild(el("p", "brand", it.brand));
    text.appendChild(el("h3", "", it.name));
    if (it.note) text.appendChild(el("p", "note", it.note));
    if (it.priority >= 3) text.appendChild(el("p", "wanted", "Most wanted"));
    text.appendChild(actions(it));
    if (giver) text.appendChild(claimRow(it, li));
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
  if (claimsOn) { paintGiver(giver ? "Loading…" : ""); if (giver) refresh(); }
})();
