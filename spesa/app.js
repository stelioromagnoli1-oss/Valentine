import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
  getAuth, GoogleAuthProvider, signInWithPopup, signInWithRedirect,
  onAuthStateChanged, signOut,
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import {
  initializeFirestore, persistentLocalCache, collection, doc, updateDoc, setDoc,
  deleteDoc, onSnapshot, serverTimestamp,
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
// "?v=N": quando cambi il codice aumenta N qui e in index.html, così i telefoni scaricano subito la versione nuova
import { firebaseConfig, ALLOWED_EMAILS } from "./config.js?v=6";
import { PRODUCTS, POPULAR, emojiFor } from "./products.js?v=6";

// ---------- Sezioni ----------
const PLACES = {
  frigo: { name: "Frigo", icon: "🧊", to: "in frigo", add: "Aggiungi al frigo", ph: "Es. Uova",
           empty: ["🧊", "Il frigo è vuoto", "Tocca + in basso per aggiungere qualcosa"] },
  casa:  { name: "Casa", icon: "🏠", to: "in casa", add: "Aggiungi per la casa", ph: "Es. Detersivo piatti",
           empty: ["🏠", "Niente per la casa", "Tocca + in basso per aggiungere qualcosa"] },
};
const STATUS_LABEL = { ok: "Presente", low: "Sta finendo", out: "Finito" };

// ---------- Firebase ----------
const fbApp = initializeApp(firebaseConfig);
const auth = getAuth(fbApp);
// cache locale: l'app si apre anche con poco segnale al supermercato
const db = initializeFirestore(fbApp, { localCache: persistentLocalCache() });
const itemsCol = collection(db, "items");

// ---------- Stato ----------
let items = [];
let byId = new Map();
let user = null;
let unsubs = [];
let loaded = false;
let tab = "spesa";
let filter = "all";
let seenShop = null;   // id già mostrati (per animare solo i nuovi)
let seenInv = null;
let bumpId = null;

// ---------- Utility ----------
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const num = (v, def = 0) => { const n = parseFloat(String(v).replace(",", ".")); return Number.isFinite(n) ? n : def; };
const fmt = (n) => (Math.round(num(n) * 100) / 100).toString().replace(".", ",");
const norm = (s) => String(s || "").trim().toLowerCase();
const cap = (s) => s.trim().charAt(0).toUpperCase() + s.trim().slice(1);
const placeOf = (it) => (it.place === "casa" ? "casa" : "frigo");
const findByName = (name) => items.find((i) => i.nameLower === norm(name));
const emo = (it) => emojiFor(it.name, placeOf(it));
const firstName = (u) => (u?.displayName || "").split(" ")[0] || (u?.email || "").split("@")[0];
const haptic = (ms = 10) => { try { navigator.vibrate?.(ms); } catch { /* niente */ } };
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const avatarColor = (name) => { let h = 0; for (const c of String(name)) h = (h * 31 + c.charCodeAt(0)) % 360; return `hsl(${h} 65% 55%)`; };
const byName = (a, b) => a.nameLower.localeCompare(b.nameLower, "it");
const store = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch { /* niente */ } },
};

function status(it) {
  const q = num(it.qty), low = num(it.low, 1);
  if (q <= 0) return "out";
  if (q <= low) return "low";
  return "ok";
}
const qtyText = (q, unit) => `${fmt(q)}${unit ? " " + esc(unit) : ""}`;

// ---------- Toast (con "Annulla") ----------
let toastTimer;
function toast(msg, action) {
  const t = $("toast");
  t.innerHTML = `<span>${esc(msg)}</span>` + (action ? `<button type="button" class="t-act">${esc(action.label || "Annulla")}</button>` : "");
  if (action) t.querySelector(".t-act").onclick = () => { hideToast(); haptic(); action.fn(); };
  t.classList.remove("show"); void t.offsetWidth; t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(hideToast, action ? 5000 : 2600);
}
const hideToast = () => $("toast").classList.remove("show");

// ---------- Effetti ----------
function burst(x, y, set = ["💖", "✨", "💕", "🎉", "⭐"]) {
  if (reduced) return;
  for (let i = 0; i < 12; i++) {
    const s = document.createElement("span");
    s.className = "particle";
    s.textContent = set[i % set.length];
    const a = Math.random() * Math.PI * 2, d = 50 + Math.random() * 70;
    s.style.left = x + "px"; s.style.top = y + "px";
    s.style.setProperty("--tx", Math.cos(a) * d + "px");
    s.style.setProperty("--ty", Math.sin(a) * d - 40 + "px");
    s.style.setProperty("--r", (Math.random() * 140 - 70) + "deg");
    document.body.appendChild(s);
    setTimeout(() => s.remove(), 1000);
  }
}
function burstFrom(el, set) {
  if (!el) return;
  const r = el.getBoundingClientRect();
  burst(r.left + r.width / 2, r.top + r.height / 2, set);
}
function celebrate() {
  if (reduced) return;
  const set = ["💖", "💕", "🎉", "🛒", "✨", "🥳", "🧺"];
  for (let i = 0; i < 40; i++) {
    const s = document.createElement("span");
    s.className = "drop";
    s.textContent = set[i % set.length];
    s.style.left = Math.random() * 100 + "vw";
    s.style.fontSize = 18 + Math.random() * 20 + "px";
    s.style.animationDuration = 1.8 + Math.random() * 1.6 + "s";
    s.style.animationDelay = Math.random() * 0.7 + "s";
    s.style.setProperty("--r", (Math.random() * 720 - 360) + "deg");
    document.body.appendChild(s);
    setTimeout(() => s.remove(), 4500);
  }
}
function popEmoji(el, e) {
  if (el.textContent === e) return;
  el.textContent = e;
  el.classList.remove("pop"); void el.offsetWidth; el.classList.add("pop");
}

// ---------- Scritture sul database ----------
function stamp(data) {
  return { ...data, updatedAt: serverTimestamp(), updatedBy: user?.email || "", updatedByName: firstName(user) };
}
function save(id, data) {
  updateDoc(doc(db, "items", id), stamp(data)).catch((e) => { console.error(e); toast("Errore: " + e.message); });
}
function create(data) {
  const ref = doc(itemsCol);
  setDoc(ref, stamp(data)).catch((e) => { console.error(e); toast("Errore: " + e.message); });
  return ref.id;
}
function remove(id) {
  deleteDoc(doc(db, "items", id)).catch((e) => { console.error(e); toast("Errore: " + e.message); });
}
const pick = (it, keys) => Object.fromEntries(keys.map((k) => [k, it[k] ?? null]));

// ---------- Azioni ----------
function addToList(it, qty = 1, extra = {}) {
  const prev = pick(it, ["onList", "listQty", "listBy", "place"]);
  save(it.id, { onList: true, listQty: (it.onList ? num(it.listQty) : 0) + qty, listBy: firstName(user), ...extra });
  return () => save(it.id, prev);
}

function buy(it, n, place) {
  const prev = pick(it, ["qty", "onList", "listQty", "place"]);
  const wasLast = it.onList && items.filter((i) => i.onList).length === 1;
  const where = place || placeOf(it);
  save(it.id, { qty: num(it.qty) + n, onList: false, listQty: 0, place: where });
  haptic(25);
  const msg = wasLast ? `✓ ${it.name}: spesa finita! 🎉` : `✓ ${it.name} +${fmt(n)} ${PLACES[where].to}`;
  toast(msg, { fn: () => save(it.id, prev) });
  if (wasLast) setTimeout(celebrate, 250);
}

function unlist(it) {
  const prev = pick(it, ["onList", "listQty"]);
  save(it.id, { onList: false, listQty: 0 });
  haptic();
  toast(`${it.name} tolto dalla lista`, { fn: () => save(it.id, prev) });
}

function changeQty(it, delta) {
  const before = num(it.qty);
  const after = Math.max(0, before + delta);
  if (after === before) return;
  bumpId = it.id;
  save(it.id, { qty: after });
  haptic(8);
  const low = num(it.low, 1);
  if (!it.onList && delta < 0) {
    const offer = { label: "🛒 In lista", fn: () => { addToList(it, 1); toast(`🛒 ${it.name} in lista`); } };
    if (after <= 0) toast(`${it.name} è finito!`, offer);
    else if (after <= low && before > low) toast(`${it.name} sta finendo`, offer);
  }
}

function deleteItem(it) {
  const data = { ...it }; delete data.id;
  remove(it.id);
  haptic(20);
  toast(`🗑️ ${it.name} eliminato`, { fn: () => setDoc(doc(db, "items", it.id), data) });
}

// ---------- Login ----------
const provider = new GoogleAuthProvider();
provider.setCustomParameters({ prompt: "select_account" });

(function hearts() {
  const box = $("login");
  const set = ["💖", "💕", "🛒", "🥕", "🍝", "🧀", "🍓", "💗"];
  for (let i = 0; i < 18; i++) {
    const h = document.createElement("span");
    h.className = "float-heart";
    h.textContent = set[i % set.length];
    h.style.left = Math.random() * 100 + "%";
    h.style.animationDuration = 9 + Math.random() * 10 + "s";
    h.style.animationDelay = -Math.random() * 15 + "s";
    box.appendChild(h);
  }
})();

$("loginBtn").onclick = async () => {
  $("loginErr").textContent = "";
  try {
    await signInWithPopup(auth, provider);
  } catch (e) {
    if (e.code === "auth/popup-blocked" || e.code === "auth/operation-not-supported-in-this-environment") {
      await signInWithRedirect(auth, provider);
    } else if (e.code !== "auth/popup-closed-by-user" && e.code !== "auth/cancelled-popup-request") {
      $("loginErr").textContent = "Errore di accesso: " + e.message;
    }
  }
};
$("logoutBtn").onclick = () => { if (confirm("Vuoi uscire?")) signOut(auth); };

onAuthStateChanged(auth, async (u) => {
  unsubs.forEach((f) => f()); unsubs = [];
  loaded = false; seenShop = null; seenInv = null; items = []; byId = new Map();
  if (!u) {
    user = null;
    $("app").classList.add("hidden");
    $("login").classList.remove("hidden");
    return;
  }
  const email = (u.email || "").toLowerCase();
  if (!ALLOWED_EMAILS.map((e) => e.toLowerCase()).includes(email)) {
    $("loginErr").textContent = `L'account ${email} non è autorizzato.`;
    await signOut(auth);
    return;
  }
  user = u;
  $("hello").textContent = firstName(u);
  $("logoutBtn").textContent = firstName(u).charAt(0).toUpperCase();
  $("login").classList.add("hidden");
  $("app").classList.remove("hidden");
  render();

  unsubs.push(onSnapshot(itemsCol, (snap) => {
    const old = byId;
    items = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    byId = new Map(items.map((i) => [i.id, i]));
    if (loaded) notifyPartner(snap, old);
    loaded = true;
    render();
  }, (err) => {
    console.error(err);
    toast("Accesso negato al database: controlla le regole Firestore");
  }));
});

// "Michelle ha comprato il latte 🎉" quando l'altra persona cambia qualcosa
function notifyPartner(snap, old) {
  const me = user?.email;
  const msgs = [];
  let who = "";
  snap.docChanges().forEach((ch) => {
    if (ch.type === "removed" || ch.doc.metadata.hasPendingWrites) return;
    const d = ch.doc.data();
    if (!d.updatedBy || d.updatedBy === me) return;
    who = d.updatedByName || "Qualcuno";
    const prev = old.get(ch.doc.id);
    if (ch.type === "added") msgs.push(d.onList ? `${who} ha messo ${d.name} in lista` : `${who} ha aggiunto ${d.name}`);
    else if (prev) {
      if (!prev.onList && d.onList) msgs.push(`${who} ha messo ${d.name} in lista`);
      else if (prev.onList && !d.onList && num(d.qty) > num(prev.qty)) msgs.push(`${who} ha comprato ${d.name} 🎉`);
      else if (num(d.qty) !== num(prev.qty)) msgs.push(`${who} ha aggiornato ${d.name}`);
    }
  });
  if (msgs.length === 1) toast("💕 " + msgs[0]);
  else if (msgs.length > 1) toast(`💕 ${who} ha fatto ${msgs.length} modifiche`);
}

// ---------- Navigazione ----------
function setTab(t) {
  if (t === tab) { window.scrollTo({ top: 0, behavior: "smooth" }); return; }
  tab = t;
  filter = "all";
  $("search").value = "";
  document.querySelectorAll(".nav-btn").forEach((b) => b.classList.toggle("active", b.dataset.tab === t));
  const inv = t !== "spesa";
  $("tab-spesa").classList.toggle("hidden", inv);
  $("tab-inv").classList.toggle("hidden", !inv);
  $("fab").classList.toggle("hidden", !inv);
  const view = inv ? $("tab-inv") : $("tab-spesa");
  view.classList.remove("view"); void view.offsetWidth; view.classList.add("view");
  if (inv) { seenInv = null; $("search").placeholder = `Cerca ${t === "frigo" ? "nel frigo" : "in casa"}…`; }
  haptic(5);
  render();
  window.scrollTo(0, 0);
}
document.querySelectorAll(".nav-btn").forEach((b) => (b.onclick = () => setTab(b.dataset.tab)));

// ---------- Render ----------
function setBadge(id, n) {
  const el = $(id);
  const was = el.textContent;
  el.textContent = n > 99 ? "99+" : String(n);
  el.classList.toggle("hidden", !n);
  if (n && was !== el.textContent) { el.classList.remove("bounce"); void el.offsetWidth; el.classList.add("bounce"); }
}

function render() {
  const listN = items.filter((i) => i.onList).length;
  const out = items.filter((i) => status(i) === "out").length;
  const low = items.filter((i) => status(i) === "low").length;
  $("summary").textContent = !loaded ? "Carico…" : [
    listN ? `${listN} da comprare` : "Lista vuota ✨",
    out ? `${out} finit${out === 1 ? "o" : "i"}` : null,
    low ? `${low} quasi finit${low === 1 ? "o" : "i"}` : null,
  ].filter(Boolean).join(" · ");
  setBadge("bSpesa", listN);
  setBadge("bFrigo", items.filter((i) => placeOf(i) === "frigo" && status(i) === "out").length);
  setBadge("bCasa", items.filter((i) => placeOf(i) === "casa" && status(i) === "out").length);
  if (tab === "spesa") renderShopping(); else renderInventory();
  bumpId = null;
}

const skeleton = (n) => Array.from({ length: n }, () => `<div class="skel"></div>`).join("");
const emptyBox = (ico, title, sub) => `<div class="empty"><div class="big">${ico}</div><b>${esc(title)}</b><span>${esc(sub)}</span></div>`;

function renderShopping() {
  const list = items.filter((i) => i.onList).sort(byName);
  $("listCount").textContent = list.length;
  $("swipeHint").classList.toggle("hidden", !list.length || store.get("hintSeen") === "1");

  if (!loaded) { $("shoppingList").innerHTML = skeleton(3); $("suggWrap").classList.add("hidden"); return; }

  const first = seenShop === null;
  seenShop = seenShop || new Set();
  $("shoppingList").innerHTML = list.length ? list.map((i) => {
    const isNew = !first && !seenShop.has(i.id);
    seenShop.add(i.id);
    const P = PLACES[placeOf(i)];
    const who = i.listBy ? `<span class="who" style="background:${avatarColor(i.listBy)}" title="Aggiunto da ${esc(i.listBy)}">${esc(i.listBy.charAt(0).toUpperCase())}</span>` : "";
    return `
    <div class="swipe ${isNew ? "enter" : ""}" data-id="${i.id}">
      <div class="swipe-bg"><span>✓ Comprato</span><span>Togli ✕</span></div>
      <div class="swipe-fg">
        <button type="button" class="check" data-buy="${i.id}" aria-label="Segna come comprato"></button>
        <span class="row-emoji">${emo(i)}</span>
        <div class="info">
          <div class="name">${esc(i.name)}</div>
          <div class="meta">${P.icon} ${P.name} · ne avete ${qtyText(i.qty, i.unit)}</div>
        </div>
        <span class="qty-pill">×${qtyText(i.listQty || 1, i.unit)}</span>
        ${who}
      </div>
    </div>`;
  }).join("") : emptyBox("🧺", "Lista vuota", "Scrivi qui sopra cosa serve 💕");

  const order = { out: 0, low: 1 };
  const sugg = items.filter((i) => !i.onList && status(i) !== "ok")
    .sort((a, b) => order[status(a)] - order[status(b)] || byName(a, b));
  $("suggWrap").classList.toggle("hidden", !sugg.length);
  $("suggestions").innerHTML = sugg.map((i) =>
    `<button type="button" class="chip-s" data-sugg="${i.id}"><span class="dot ${status(i)}"></span>${emo(i)} ${esc(i.name)}</button>`
  ).join("");
}

function renderInventory() {
  const place = tab;
  const mine = items.filter((i) => placeOf(i) === place);
  const counts = { ok: 0, low: 0, out: 0 };
  mine.forEach((i) => counts[status(i)]++);
  $("cOk").textContent = counts.ok; $("cLow").textContent = counts.low; $("cOut").textContent = counts.out;
  document.querySelectorAll("#tiles .tile").forEach((t) => t.classList.toggle("active", t.dataset.f === filter));
  $("filterNote").classList.toggle("hidden", filter === "all");
  if (filter !== "all") {
    $("filterNote").innerHTML = `<span>Solo: ${{ ok: "presenti", low: "quasi finiti", out: "finiti" }[filter]}</span><button type="button" data-f="all">Mostra tutti</button>`;
  }

  if (!loaded) { $("invList").innerHTML = skeleton(4); return; }

  const q = norm($("search").value);
  const order = { out: 0, low: 1, ok: 2 };
  const list = mine
    .filter((i) => filter === "all" || status(i) === filter)
    .filter((i) => !q || i.nameLower.includes(q))
    .sort((a, b) => order[status(a)] - order[status(b)] || byName(a, b));

  const first = seenInv === null;
  seenInv = seenInv || new Set();
  if (!list.length) {
    const E = PLACES[place].empty;
    $("invList").innerHTML = mine.length
      ? emptyBox("🔍", "Nessun risultato", q ? `Niente che contenga “${q}”` : "Niente in questa categoria")
      : emptyBox(E[0], E[1], E[2]);
    return;
  }
  $("invList").innerHTML = list.map((i) => {
    const st = status(i);
    const isNew = !first && !seenInv.has(i.id);
    seenInv.add(i.id);
    const qty = num(i.qty);
    const capQ = Math.max(num(i.low, 1) * 3, 3);
    const pct = qty <= 0 ? 0 : Math.max(8, Math.min(100, (qty / capQ) * 100));
    return `
    <div class="inv-row ${st} ${isNew ? "enter" : ""}">
      <button type="button" class="inv-main" data-edit="${i.id}">
        <span class="badge-emoji">${emo(i)}</span>
        <span class="info">
          <span class="name">${esc(i.name)}${i.onList ? '<span class="mini-cart" title="In lista">🛒</span>' : ""}</span>
          <span class="level"><i style="width:${pct}%"></i></span>
          <span class="meta"><span class="st">${STATUS_LABEL[st]}</span>${i.unit ? " · " + esc(i.unit) : ""}</span>
        </span>
      </button>
      <div class="stepper inv-step">
        <button type="button" data-dec="${i.id}" aria-label="meno">−</button>
        <span class="count ${bumpId === i.id ? "bump" : ""}">${fmt(qty)}</span>
        <button type="button" data-inc="${i.id}" aria-label="più">+</button>
      </div>
      ${i.onList ? "" : `<button type="button" class="icon-btn" data-tolist="${i.id}" aria-label="Metti in lista">🛒</button>`}
    </div>`;
  }).join("");
}

$("search").addEventListener("input", renderInventory);
document.addEventListener("click", (e) => {
  const f = e.target.closest("[data-f]");
  if (!f) return;
  filter = filter === f.dataset.f ? "all" : f.dataset.f;
  haptic(5);
  renderInventory();
});

// ---------- Controlli comuni: stepper e selettori ----------
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-step]");
  if (!b) return;
  const input = $(b.dataset.for);
  input.value = fmt(Math.max(0, num(input.value) + num(b.dataset.step))).replace(",", ".");
  input.dispatchEvent(new Event("input", { bubbles: true }));
  haptic(5);
});
function segSet(id, val) {
  $(id).querySelectorAll("button").forEach((b) => b.classList.toggle("on", b.dataset.place === val));
}
const segGet = (id) => $(id).querySelector("button.on")?.dataset.place || "frigo";
["placeSeg", "buyPlace", "editPlace"].forEach((id) => {
  $(id).addEventListener("click", (e) => {
    const b = e.target.closest("[data-place]");
    if (!b) return;
    segSet(id, b.dataset.place);
    haptic(5);
  });
});

// ---------- Suggerimenti automatici (scrivi "p" → patate, pasta, pane…) ----------
function suggest(q, preferPlace) {
  q = norm(q);
  if (!q) return [];
  const seen = new Set();
  const pool = [];
  items.forEach((i) => { seen.add(i.nameLower); pool.push({ name: i.name, place: placeOf(i), item: i }); });
  PRODUCTS.forEach((p) => { const k = norm(p.name); if (!seen.has(k)) { seen.add(k); pool.push(p); } });
  const score = (p) => {
    const n = norm(p.name);
    let s;
    if (n.startsWith(q)) s = 0;
    else if (n.split(/\s+/).some((w) => w.startsWith(q))) s = 1;
    else if (q.length >= 3 && n.includes(q)) s = 2;
    else return -1;
    if (!p.item) s += POPULAR.has(n) ? 0.3 : 0.6;       // prima le cose che avete già, poi le più comuni
    if (preferPlace && p.place !== preferPlace) s += 3; // in Frigo/Casa prima quelli di quella sezione
    return s;
  };
  return pool.map((p) => ({ p, s: score(p) })).filter((x) => x.s >= 0)
    .sort((a, b) => a.s - b.s || a.p.name.localeCompare(b.p.name, "it"))
    .slice(0, 10).map((x) => x.p);
}

function highlight(name, q) {
  q = q.trim();
  const i = norm(name).indexOf(norm(q));
  if (i < 0 || !q) return esc(name);
  return esc(name.slice(0, i)) + "<b>" + esc(name.slice(i, i + q.length)) + "</b>" + esc(name.slice(i + q.length));
}

function attachAutocomplete(input, box, getPreferPlace, onPick) {
  let results = [];
  let hideTimer;
  const hide = () => box.classList.add("hidden");
  const show = () => {
    clearTimeout(hideTimer);
    results = suggest(input.value, getPreferPlace());
    if (!results.length || (results.length === 1 && norm(results[0].name) === norm(input.value))) return hide();
    box.innerHTML = results.map((p, idx) => {
      const where = PLACES[p.place].icon;
      const hint = p.item ? (p.item.onList ? "già in lista" : `${where} ne avete ${fmt(p.item.qty)}`) : where;
      return `<button type="button" data-ac="${idx}"><span class="ac-emoji">${emojiFor(p.name, p.place)}</span><span>${highlight(p.name, input.value)}</span><span class="hint">${hint}</span></button>`;
    }).join("");
    box.classList.remove("hidden");
  };
  input.addEventListener("input", show);
  input.addEventListener("focus", show);
  input.addEventListener("blur", () => { hideTimer = setTimeout(hide, 200); });
  input.addEventListener("keydown", (e) => { if (e.key === "Escape") hide(); });
  // pointerdown: evita che il campo perda il focus (e che la lista sparisca prima del tocco)
  box.addEventListener("pointerdown", (e) => { if (e.target.closest("[data-ac]")) e.preventDefault(); });
  box.addEventListener("mousedown", (e) => { if (e.target.closest("[data-ac]")) e.preventDefault(); });
  box.addEventListener("click", (e) => {
    const b = e.target.closest("[data-ac]");
    if (!b) return;
    e.stopPropagation();
    const p = results[+b.dataset.ac];
    input.value = p.name;
    hide();
    haptic(5);
    onPick(p);
  });
  return hide;
}

// icona mentre scrivi: quella del nome esatto, altrimenti del primo suggerimento
function previewEmoji(name, place, empty) {
  if (!name.trim()) return empty;
  const e = emojiFor(name, place);
  if (e !== "🍽️" && e !== "🏠") return e;
  const s = suggest(name, place)[0];
  return s ? emojiFor(s.name, s.place) : e;
}

// ---------- Aggiungi alla spesa ----------
function onListNameChange() {
  const name = $("listName").value;
  popEmoji($("addEmoji"), previewEmoji(name, segGet("placeSeg"), "🛒"));
  const ex = findByName(name);
  const p = ex ? placeOf(ex) : PRODUCTS.find((x) => norm(x.name) === norm(name))?.place;
  if (p) segSet("placeSeg", p);
}
$("listName").addEventListener("input", onListNameChange);
const hideListAc = attachAutocomplete($("listName"), $("acList"), () => null, () => { onListNameChange(); });

$("addListForm").onsubmit = (e) => {
  e.preventDefault();
  const name = $("listName").value.trim();
  if (!name) return;
  const qty = num($("listQty").value, 1) || 1;
  const place = segGet("placeSeg");
  const existing = findByName(name);
  let undo;
  if (existing) {
    undo = addToList(existing, qty, { place });
  } else {
    const id = create({
      name: cap(name), nameLower: norm(name), qty: 0, unit: "", low: 1, place,
      onList: true, listQty: qty, listBy: firstName(user),
    });
    undo = () => remove(id);
  }
  burstFrom($("addBtn"), ["🛒", "💖", "✨"]);
  haptic(15);
  toast(`🛒 ${cap(name)} in lista`, { fn: undo });
  $("listName").value = ""; $("listQty").value = 1;
  popEmoji($("addEmoji"), "🛒");
  hideListAc();
  $("listName").focus();
};

// ---------- Righe della spesa: tocco e scorrimento ----------
function enableSwipe(listEl) {
  let row = null, fg = null, startX = 0, startY = 0, dx = 0, dragging = false, pid = null;
  const reset = () => { row = null; fg = null; dragging = false; dx = 0; };
  listEl.addEventListener("pointerdown", (e) => {
    const r = e.target.closest(".swipe");
    if (!r || e.target.closest("button")) return;
    row = r; fg = r.querySelector(".swipe-fg"); startX = e.clientX; startY = e.clientY; dx = 0; dragging = false; pid = e.pointerId;
  });
  listEl.addEventListener("pointermove", (e) => {
    if (!row || e.pointerId !== pid) return;
    const mx = e.clientX - startX, my = e.clientY - startY;
    if (!dragging) {
      if (Math.abs(mx) > 10 && Math.abs(mx) > Math.abs(my) * 1.4) {
        dragging = true;
        try { fg.setPointerCapture(pid); } catch { /* niente */ }
        row.classList.add("dragging");
      } else if (Math.abs(my) > 12) { reset(); return; } else return;
    }
    dx = mx;
    fg.style.transform = `translateX(${dx}px) rotate(${dx / 60}deg)`;
    row.classList.toggle("dir-left", dx < 0);
    const armed = Math.abs(dx) > 90;
    if (armed && !row.classList.contains("armed")) haptic(12);
    row.classList.toggle("armed", armed);
  });
  const end = () => {
    if (!row) return;
    const r = row, f = fg, d = dx, wasDragging = dragging;
    reset();
    r.classList.remove("dragging");
    if (wasDragging && Math.abs(d) > 90) {
      f.style.transform = `translateX(${d > 0 ? 120 : -120}%)`;
      const it = byId.get(r.dataset.id);
      store.set("hintSeen", "1");
      if (d > 0) burstFrom(r, ["✅", "💖", "✨", "🎉"]);
      setTimeout(() => { if (it) (d > 0 ? buy(it, num(it.listQty, 1) || 1) : unlist(it)); }, 160);
    } else {
      f.style.transform = "";
      r.classList.remove("armed", "dir-left");
    }
  };
  listEl.addEventListener("pointerup", end);
  listEl.addEventListener("pointercancel", end);
}
enableSwipe($("shoppingList"));
$("hintClose").onclick = () => { store.set("hintSeen", "1"); $("swipeHint").classList.add("hidden"); };

// ---------- Click nelle liste ----------
document.addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  const get = (attr) => b.dataset[attr] && byId.get(b.dataset[attr]);
  let it;
  if ((it = get("buy"))) openBuy(it);
  else if ((it = get("sugg"))) {
    const undo = addToList(it, 1);
    burstFrom(b, ["🛒", "💖", "✨"]);
    haptic(12);
    toast(`🛒 ${it.name} in lista`, { fn: undo });
  } else if ((it = get("tolist"))) {
    const undo = addToList(it, 1);
    burstFrom(b, ["🛒", "✨"]);
    toast(`🛒 ${it.name} in lista`, { fn: undo });
  } else if ((it = get("inc"))) changeQty(it, 1);
  else if ((it = get("dec"))) changeQty(it, -1);
  else if ((it = get("edit"))) openEdit(it);
});

// ---------- Sheet (pannelli dal basso) ----------
function openSheet(id) {
  $(id).showModal();
  haptic(5);
}
document.querySelectorAll("dialog.sheet").forEach((d) => {
  // tocco fuori dal pannello = chiudi
  d.addEventListener("click", (e) => {
    if (e.target !== d) return;
    const r = d.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) d.close();
  });
  d.querySelectorAll("[data-close]").forEach((b) => (b.onclick = () => d.close()));
});

// --- Comprato ---
let buying = null;
const QUICK = [1, 2, 3, 4, 6, 12];
function openBuy(it) {
  buying = it;
  $("buyEmoji").textContent = emo(it);
  $("buyTitle").textContent = it.name;
  $("buyQty").value = num(it.listQty, 1) || 1;
  segSet("buyPlace", placeOf(it));
  renderQuick();
  openSheet("buySheet");
}
function renderQuick() {
  const v = num($("buyQty").value);
  $("buyQuick").innerHTML = QUICK.map((n) => `<button type="button" class="${n === v ? "on" : ""}" data-quick="${n}">${n}</button>`).join("");
}
$("buyQty").addEventListener("input", renderQuick);
$("buyQuick").addEventListener("click", (e) => {
  const b = e.target.closest("[data-quick]");
  if (!b) return;
  $("buyQty").value = b.dataset.quick;
  renderQuick();
  haptic(5);
});
$("buyForm").onsubmit = (e) => {
  e.preventDefault();
  if (!buying) return;
  const it = byId.get(buying.id) || buying;
  burstFrom($("buyOk"), ["✅", "💖", "✨", "🎉"]);
  buy(it, num($("buyQty").value, 0), segGet("buyPlace"));
  $("buySheet").close();
  buying = null;
};

// --- Aggiungi a frigo/casa ---
$("fab").onclick = () => {
  const P = PLACES[tab];
  $("addSheetTitle").textContent = `${P.icon} ${P.add}`;
  $("fName").placeholder = P.ph;
  $("fName").value = ""; $("fQty").value = 1; $("fUnit").value = ""; $("fLow").value = 1;
  $("invEmoji").textContent = P.icon;
  openSheet("addSheet");
  setTimeout(() => $("fName").focus(), 120);
};
$("fName").addEventListener("input", () => popEmoji($("invEmoji"), previewEmoji($("fName").value, tab, PLACES[tab].icon)));
attachAutocomplete($("fName"), $("acInv"), () => tab, () => { popEmoji($("invEmoji"), emojiFor($("fName").value, tab)); $("fName").blur(); });
$("addInvForm").onsubmit = (e) => {
  e.preventDefault();
  const place = tab;
  const name = $("fName").value.trim();
  if (!name) return;
  const qty = num($("fQty").value, 0);
  const unit = $("fUnit").value.trim();
  const low = num($("fLow").value, 1);
  const existing = findByName(name);
  if (existing) {
    const prev = pick(existing, ["qty", "unit", "low", "place"]);
    save(existing.id, { qty: num(existing.qty) + qty, ...(unit && { unit }), low, place });
    toast(`${PLACES[place].icon} ${existing.name}: +${fmt(qty)}`, { fn: () => save(existing.id, prev) });
  } else {
    const id = create({ name: cap(name), nameLower: norm(name), qty, unit, low, place, onList: false, listQty: 0 });
    toast(`${PLACES[place].icon} ${cap(name)} aggiunto`, { fn: () => remove(id) });
  }
  burstFrom($("fab"), ["✨", "💖", PLACES[place].icon]);
  haptic(15);
  $("addSheet").close();
};

// --- Modifica ---
let editing = null;
function openEdit(it) {
  editing = it;
  $("editEmoji").textContent = emo(it);
  $("eName").value = it.name;
  $("eQty").value = num(it.qty);
  $("eUnit").value = it.unit || "";
  $("eLow").value = num(it.low, 1);
  segSet("editPlace", placeOf(it));
  openSheet("editSheet");
}
$("eName").addEventListener("input", () => popEmoji($("editEmoji"), emojiFor($("eName").value, segGet("editPlace"))));
$("editForm").onsubmit = (e) => {
  e.preventDefault();
  const it = editing && (byId.get(editing.id) || editing);
  if (!it) return;
  const name = $("eName").value.trim() || it.name;
  const prev = pick(it, ["name", "nameLower", "qty", "unit", "low", "place"]);
  save(it.id, {
    name: cap(name), nameLower: norm(name),
    qty: Math.max(0, num($("eQty").value)), unit: $("eUnit").value.trim(),
    low: Math.max(0, num($("eLow").value, 1)), place: segGet("editPlace"),
  });
  bumpId = it.id;
  toast(`✏️ ${cap(name)} salvato`, { fn: () => save(it.id, prev) });
  $("editSheet").close();
  editing = null;
};
$("eDelete").onclick = () => {
  const it = editing && (byId.get(editing.id) || editing);
  if (!it) return;
  $("editSheet").close();
  editing = null;
  deleteItem(it);
};
