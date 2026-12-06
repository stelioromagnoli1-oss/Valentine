import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
  getAuth, GoogleAuthProvider, signInWithPopup, signInWithRedirect,
  onAuthStateChanged, signOut,
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import {
  initializeFirestore, persistentLocalCache, collection, doc, updateDoc, setDoc,
  deleteDoc, onSnapshot, serverTimestamp, getDoc, writeBatch, arrayUnion, arrayRemove,
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
// "?v=N": quando cambi il codice aumenta N qui e in index.html, così i telefoni scaricano subito la versione nuova
import { firebaseConfig, ALLOWED_EMAILS, NICKNAMES } from "./config.js?v=10";
import { PRODUCTS, POPULAR, emojiFor, productInfo } from "./products.js?v=10";
import { RECIPES, CATEGORIES, TAGS } from "./recipes.js?v=10";
import { parseMessage } from "./smart.js?v=10";

// ---------- Sezioni ----------
const PLACES = {
  frigo:    { name: "Frigo", icon: "🧊", to: "in frigo", add: "Aggiungi al frigo", ph: "Es. Uova", in: "nel frigo",
              empty: "Il frigo è vuoto 🥶" },
  freezer:  { name: "Freezer", icon: "❄️", to: "in freezer", add: "Aggiungi al freezer", ph: "Es. Piselli surgelati", in: "nel freezer",
              empty: "Il freezer è vuoto ❄️" },
  dispensa: { name: "Dispensa", icon: "🥫", to: "in dispensa", add: "Aggiungi in dispensa", ph: "Es. Pasta", in: "in dispensa",
              empty: "La dispensa è vuota 🕸️" },
  casa:     { name: "Casa", icon: "🏠", to: "in casa", add: "Aggiungi per la casa", ph: "Es. Detersivo piatti", in: "in casa",
              empty: "Il mobiletto è vuoto 🧹" },
};
const INV_TABS = ["frigo", "dispensa", "casa"];   // le sezioni in basso (il Freezer sta dentro Frigo)
const STATUS_LABEL = { ok: "C'è", low: "Sta finendo", out: "Finito" };

// I ripiani dei mobili 3D: ogni prodotto va sul ripiano della sua categoria
const ZONES = {
  frigo: [
    { id: "latte", label: "🧀 Latticini e formaggi", cats: ["latticini", "formaggi"] },
    { id: "carne", label: "🥩 Carne, pesce e salumi", cats: ["carne", "pesce", "salumi"] },
    { id: "altro", label: "🍽️ Altro", cats: [] },
    { id: "cassetto", label: "🥬 Cassetto frutta e verdura", cats: ["verdura", "erbe", "frutta"], cls: "drawer" },
  ],
  freezer: [
    { id: "gelati", label: "🍦 Gelati e dolci", cats: [], cls: "ice", re: /^(gelat[oi]\b|ghiaccioli|coni gelato|sorbett|semifredd|torte? |croissant)/i },
    { id: "pronti", label: "🍕 Pizze e piatti pronti", cats: [], cls: "ice", re: /(pizz|lasagn|piatti pronti|sofficin|crocchett|gnocchi|tortellin|ravioli|focacc|pane )/i },
    { id: "carne", label: "🥩 Carne e pesce", cats: ["carne", "pesce", "salumi"], cls: "ice", re: /(carne|pollo|hamburger|cotolett|polpett|pesce|gamber|calamar|merluzz|misto mare|salmon|tonno)/i },
    { id: "verdure", label: "🥦 Verdure e frutta", cats: ["verdura", "erbe", "frutta"], cls: "ice", re: /(verdur|piselli|spinaci|fagiolin|minestron|patat|broccol|carciof|zucchin|mais|frutti di bosco|edamame)/i },
    { id: "altro", label: "🧊 Ghiaccio e altro", cats: [], cls: "ice" },
  ],
  dispensa: [
    { id: "pasta", label: "🍝 Pasta, riso e cereali", cats: ["pasta", "riso_cereali"] },
    { id: "conserve", label: "🥫 Conserve e scatolame", cats: ["dispensa"] },
    { id: "condimenti", label: "🫒 Olio, spezie e ingredienti", cats: ["condimenti", "cucina"] },
    { id: "colazione", label: "☕ Colazione, pane e dolci", cats: ["colazione_dolci", "forno", "bambini"] },
    { id: "snack", label: "🥜 Snack", cats: ["frutta_secca_snack"] },
    { id: "bevande", label: "🥤 Bevande", cats: ["bevande"] },
    { id: "altro", label: "🧺 Cesta e altro", cats: [], cls: "basket" },
  ],
  casa: [
    { id: "pulizia", label: "🧽 Pulizia", cats: ["pulizia"] },
    { id: "carta", label: "🧻 Carta e cucina", cats: ["carta_cucina"] },
    { id: "igiene", label: "🧴 Bagno e igiene", cats: ["igiene"] },
    { id: "farmacia", label: "💊 Farmacia", cats: ["farmacia"] },
    { id: "altro", label: "💡 Varie", cats: [] },
  ],
};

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
let doorOpen = false;    // ante del mobile 3D aperte?
let fridgeSub = "frigo"; // nella sezione Frigo: "frigo" o "freezer"
let favs = new Set();    // ricette preferite (condivise tra voi due)
let rFilter = "all", rCat = "", shownRecipe = null, rChecked = null;
let ingMemo = new Map(); // stato degli ingredienti, si svuota a ogni cambiamento dei prodotti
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
const placeOf = (it) => (PLACES[it.place] ? it.place : "frigo");
const curPlace = () => (tab === "frigo" ? fridgeSub : tab);   // il mobile che si sta guardando
const inTab = (it, t) => { const p = placeOf(it); return t === "frigo" ? p === "frigo" || p === "freezer" : p === t; };
const findByName = (name) => items.find((i) => i.nameLower === norm(name));
const emo = (it) => emojiFor(it.name, placeOf(it));
const firstName = (u) => (NICKNAMES || {})[(u?.email || "").toLowerCase()]
  || (u?.displayName || "").split(" ")[0] || (u?.email || "").split("@")[0];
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
  const prev = pick(it, ["qty", "onList", "listQty", "place", "listAmt", "listFor"]);
  const wasLast = it.onList && items.filter((i) => i.onList).length === 1;
  const where = place || placeOf(it);
  save(it.id, { qty: num(it.qty) + n, onList: false, listQty: 0, place: where, listAmt: "", listFor: [] });
  haptic(25);
  const msg = wasLast ? `✓ ${it.name}: spesa finita! 🎉` : `✓ ${it.name} +${fmt(n)} ${PLACES[where].to}`;
  toast(msg, { fn: () => save(it.id, prev) });
  if (wasLast) setTimeout(celebrate, 250);
}

function unlist(it) {
  const prev = pick(it, ["onList", "listQty", "listAmt", "listFor"]);
  save(it.id, { onList: false, listQty: 0, listAmt: "", listFor: [] });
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
  loaded = false; seenShop = null; seenInv = null; items = []; byId = new Map(); favs = new Set(); ingMemo = new Map();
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
    ingMemo = new Map();
    if (loaded) notifyPartner(snap, old);
    const firstLoad = !loaded;
    loaded = true;
    render();
    if (firstLoad && !snap.metadata.fromCache) migrateDispensa().then(migrateVerdure).then(migrateFreezer);
  }, (err) => {
    console.error(err);
    toast("Accesso negato al database: controlla le regole Firestore");
  }));
  unsubs.push(onSnapshot(doc(db, "meta", "recipes"), (s) => {
    favs = new Set(s.data()?.fav || []);
    if (tab === "idee") renderIdee();
  }, (err) => console.error(err)));
});

// Una volta sola: pasta, scatolame, bevande… passano dal Frigo alla nuova Dispensa
async function migrateDispensa() {
  try {
    const ref = doc(db, "meta", "app");
    const snap = await getDoc(ref);
    if (snap.exists() && snap.data().dispensa) return;
    const batch = writeBatch(db);
    let n = 0;
    items.forEach((it) => {
      if (it.place && it.place !== "frigo") return;
      if (productInfo(it.name)?.place !== "dispensa") return;
      batch.update(doc(db, "items", it.id), { place: "dispensa" });
      n++;
    });
    batch.set(ref, { dispensa: true }, { merge: true });
    await batch.commit();
    if (n) toast(`🥫 Ho spostato ${n} prodott${n === 1 ? "o" : "i"} nella nuova Dispensa`);
  } catch (e) { console.error(e); }
}

// Una volta sola: patate, cipolle, aglio e banane tornano in frigo con la frutta e la verdura
async function migrateVerdure() {
  try {
    const ref = doc(db, "meta", "app");
    const snap = await getDoc(ref);
    if (snap.exists() && snap.data().verdure) return;
    const batch = writeBatch(db);
    let n = 0;
    items.forEach((it) => {
      if (it.place !== "dispensa" || productInfo(it.name)?.place !== "frigo") return;
      if (!/^(patat|cipolle|aglio|scalogn|banan)/i.test(it.name)) return;
      batch.update(doc(db, "items", it.id), { place: "frigo" });
      n++;
    });
    batch.set(ref, { verdure: true }, { merge: true });
    await batch.commit();
    if (n) toast(`🥬 Frutta e verdura: ${n} prodott${n === 1 ? "o spostato" : "i spostati"} in frigo`);
  } catch (e) { console.error(e); }
}

// Una volta sola: surgelati, gelati e ghiaccio passano dal Frigo al nuovo Freezer
async function migrateFreezer() {
  try {
    const ref = doc(db, "meta", "app");
    const snap = await getDoc(ref);
    if (snap.exists() && snap.data().freezer) return;
    const batch = writeBatch(db);
    let n = 0;
    items.forEach((it) => {
      if (placeOf(it) !== "frigo" || productInfo(it.name)?.place !== "freezer") return;
      batch.update(doc(db, "items", it.id), { place: "freezer" });
      n++;
    });
    batch.set(ref, { freezer: true }, { merge: true });
    await batch.commit();
    if (n) toast(`❄️ Ho spostato ${n} prodott${n === 1 ? "o" : "i"} nel nuovo Freezer`);
  } catch (e) { console.error(e); }
}

// "Missi ha comprato il latte 🎉" quando l'altra persona cambia qualcosa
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
  document.body.dataset.tab = t;   // ogni sezione ha il suo colore
  requestAnimationFrame(() => {
    const c = getComputedStyle(document.body).getPropertyValue("--accent").trim();
    if (c) document.querySelector('meta[name="theme-color"]').setAttribute("content", c);
  });
  $("search").value = "";
  document.querySelectorAll(".nav-btn").forEach((b) => b.classList.toggle("active", b.dataset.tab === t));
  const inv = INV_TABS.includes(t);
  $("tab-spesa").classList.toggle("hidden", t !== "spesa");
  $("tab-inv").classList.toggle("hidden", !inv);
  $("tab-idee").classList.toggle("hidden", t !== "idee");
  $("fab").classList.toggle("hidden", !inv);
  $("subSeg").classList.toggle("hidden", t !== "frigo");
  $("smart").classList.toggle("hidden", t === "idee");
  smartTabChanged();
  const view = $(inv ? "tab-inv" : "tab-" + t);
  view.classList.remove("view"); void view.offsetWidth; view.classList.add("view");
  if (inv) {
    seenInv = null;
    $("search").placeholder = `Cerca ${PLACES[curPlace()].in}…`;
    $("cab").dataset.place = curPlace();
    setDoor(false, true);
    setTimeout(() => { if (tab === t) setDoor(true); }, reduced ? 0 : 150);  // le ante si aprono da sole
  }
  haptic(5);
  render();
  window.scrollTo(0, 0);
}
document.querySelectorAll(".nav-btn").forEach((b) => (b.onclick = () => setTab(b.dataset.tab)));

// Frigo ↔ Freezer (dentro la sezione Frigo)
function setSub(sub) {
  if (sub === fridgeSub) return;
  fridgeSub = sub;
  document.body.dataset.sub = sub;
  requestAnimationFrame(() => {
    const c = getComputedStyle(document.body).getPropertyValue("--accent").trim();
    if (c) document.querySelector('meta[name="theme-color"]').setAttribute("content", c);
  });
  $("search").value = "";
  $("search").placeholder = `Cerca ${PLACES[sub].in}…`;
  seenInv = null;
  setDoor(false, true);
  $("cab").dataset.place = sub;
  setTimeout(() => { if (tab === "frigo" && fridgeSub === sub) setDoor(true); }, reduced ? 0 : 120);
  haptic(8);
  render();
  smartTabChanged();
}
function renderSubSeg() {
  ["frigo", "freezer"].forEach((p) => {
    const mine = items.filter((i) => placeOf(i) === p);
    const out = mine.filter((i) => status(i) === "out" && !i.onList).length;
    const b = $("subSeg").querySelector(`[data-sub=${p}]`);
    b.classList.toggle("on", fridgeSub === p);
    b.querySelector("small").textContent = mine.filter((i) => status(i) !== "out").length;
    b.querySelector("em").textContent = out || "";
    b.querySelector("em").classList.toggle("hidden", !out);
  });
}
$("subSeg").addEventListener("click", (e) => {
  const b = e.target.closest("[data-sub]");
  if (b) setSub(b.dataset.sub);
});
document.body.dataset.sub = fridgeSub;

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
  INV_TABS.forEach((p) => setBadge("b-" + p, items.filter((i) => inTab(i, p) && status(i) === "out" && !i.onList).length));
  if (tab === "spesa") renderShopping();
  else if (tab === "idee") renderIdee();
  else renderInventory();
  if ($("recipeSheet").open) renderRecipeSheet();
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
    const forR = (i.listFor || []).filter(Boolean);
    const recipe = i.listAmt || forR.length
      ? `<div class="meta rec">${forR.length ? "🍳" : "⚖️"} ${[i.listAmt, forR.length ? "per " + forR.join(", ") : ""].filter(Boolean).map(esc).join(" · ")}</div>` : "";
    return `
    <div class="swipe ${isNew ? "enter" : ""}" data-id="${i.id}">
      <div class="swipe-bg"><span>✓ Comprato</span><span>Togli ✕</span></div>
      <div class="swipe-fg">
        <button type="button" class="check" data-buy="${i.id}" aria-label="Segna come comprato"></button>
        <span class="row-emoji">${emo(i)}</span>
        <div class="info">
          <div class="name">${esc(i.name)}</div>
          <div class="meta">${P.icon} ${P.name} · ${num(i.qty) > 0 ? "ne avete " + qtyText(i.qty, i.unit) : "finito"}</div>
          ${recipe}
        </div>
        <span class="qty-pill">×${qtyText(i.listQty || 1, i.unit)}</span>
        ${who}
      </div>
    </div>`;
  }).join("") : emptyBox("🧺", "Lista vuota", "Scrivi qui sopra cosa serve, o prendi un'idea dai Suggerimenti 💡");

  const order = { out: 0, low: 1 };
  const sugg = items.filter((i) => !i.onList && status(i) !== "ok")
    .sort((a, b) => order[status(a)] - order[status(b)] || byName(a, b));
  $("suggWrap").classList.toggle("hidden", !sugg.length);
  $("suggestions").innerHTML = sugg.map((i) =>
    `<button type="button" class="chip-s" data-sugg="${i.id}"><span class="dot ${status(i)}"></span>${emo(i)} ${esc(i.name)}</button>`
  ).join("");
}

// ---------- Frigo / Dispensa / Casa ----------
function zoneOf(it, place) {
  const cat = productInfo(it.name)?.cat;
  const zones = ZONES[place];
  return zones.find((z) => z.re?.test(it.name)) || (cat && zones.find((z) => z.cats.includes(cat))) || zones.find((z) => z.id === "altro");
}

function setDoor(open, instant) {
  doorOpen = open;
  const cab = $("cab");
  cab.classList.toggle("instant", !!instant);
  cab.classList.toggle("open", open);
  if (open && !instant && !reduced) {
    cab.classList.remove("fresh"); void cab.offsetWidth; cab.classList.add("fresh");
    clearTimeout(setDoor.t); setDoor.t = setTimeout(() => cab.classList.remove("fresh"), 1400);
  }
  $("cabHint").textContent = open ? "Tocca un prodotto per cambiarlo · tienilo premuto e trascinalo per spostarlo" : "Tocca le ante per aprire 👆";
}

function renderCabinet(place, mine, q) {
  const present = mine.filter((i) => status(i) !== "out");
  const missing = mine.filter((i) => status(i) === "out");
  // dentro: solo quello che c'è, diviso per ripiani
  let idx = 0;
  const shelves = ZONES[place].map((z) => {
    const inZone = present.filter((i) => zoneOf(i, place) === z).sort(byName);
    if (!inZone.length && !z.cls) return "";
    const jars = inZone.map((i) => {
      const st = status(i);
      const hit = q && i.nameLower.includes(q);
      return `<button type="button" class="jar ${st} ${q ? (hit ? "hit" : "dim") : ""}" data-edit="${i.id}" style="--i:${idx++}" title="${esc(i.name)} · ${fmt(i.qty)}">
        <span class="je">${emo(i)}</span><span class="jq">${fmt(i.qty)}</span><span class="jn">${esc(i.name)}</span></button>`;
    }).join("");
    return `<div class="zone ${z.cls || ""}"><div class="zone-l">${z.label}</div><div class="zone-items">${jars || '<span class="zone-empty">vuoto</span>'}</div></div>`;
  }).join("");
  $("cabInside").innerHTML = present.length ? shelves
    : `<div class="cab-empty"><span>${{ frigo: "🥶", freezer: "🧊" }[place] || "🕸️"}</span>${esc(PLACES[place].empty)}</div>`;
  // il post-it sull'anta chiusa: cosa manca
  const names = missing.map((i) => i.name).sort((a, b) => a.localeCompare(b, "it"));
  $("postit").innerHTML = names.length
    ? `<b>Manca:</b>${names.slice(0, 5).map((n) => `<span>• ${esc(n)}</span>`).join("")}${names.length > 5 ? `<span>+ altri ${names.length - 5}</span>` : ""}`
    : `<b>Tutto ok!</b><span>Non manca niente 💚</span>`;
  $("magnet").textContent = present.length ? `${present.length} dentro` : "vuoto";
}

function invRow(i, isNew) {
  const st = status(i);
  const qty = num(i.qty);
  const capQ = Math.max(num(i.low, 1) * 3, 3);
  const pct = qty <= 0 ? 0 : Math.max(8, Math.min(100, (qty / capQ) * 100));
  const cart = i.onList
    ? `<span class="in-list" title="È già nella lista">✓🛒</span>`
    : `<button type="button" class="icon-btn ${st === "out" ? "hot" : ""}" data-tolist="${i.id}" aria-label="Metti in lista">🛒</button>`;
  return `
    <div class="inv-row ${st} ${isNew ? "enter" : ""}">
      <button type="button" class="inv-main" data-edit="${i.id}">
        <span class="badge-emoji">${emo(i)}<i class="st-ico">${{ ok: "✓", low: "!", out: "✕" }[st]}</i></span>
        <span class="info">
          <span class="name">${esc(i.name)}</span>
          <span class="level"><i style="width:${pct}%"></i></span>
          <span class="meta"><span class="st">${STATUS_LABEL[st]}</span>${i.unit ? " · " + esc(i.unit) : ""}</span>
        </span>
      </button>
      <div class="stepper inv-step">
        <button type="button" data-dec="${i.id}" aria-label="meno">−</button>
        <span class="count ${bumpId === i.id ? "bump" : ""}">${fmt(qty)}</span>
        <button type="button" data-inc="${i.id}" aria-label="più">+</button>
      </div>
      ${cart}
    </div>`;
}

function renderInventory() {
  const place = curPlace();
  if (tab === "frigo") renderSubSeg();
  const mine = items.filter((i) => placeOf(i) === place);
  const counts = { ok: 0, low: 0, out: 0 };
  mine.forEach((i) => counts[status(i)]++);
  $("cOk").textContent = counts.ok; $("cLow").textContent = counts.low; $("cOut").textContent = counts.out;

  if (!loaded) { $("cabInside").innerHTML = ""; $("invSections").innerHTML = skeleton(4); return; }

  const q = norm($("search").value);
  renderCabinet(place, mine, q);

  const first = seenInv === null;
  seenInv = seenInv || new Set();
  const list = mine.filter((i) => !q || i.nameLower.includes(q)).sort(byName);
  if (!list.length) {
    $("invSections").innerHTML = mine.length
      ? emptyBox("🔍", "Nessun risultato", `Niente che contenga “${q}”`)
      : emptyBox(PLACES[place].icon, PLACES[place].empty, "Tocca + in basso per aggiungere qualcosa");
    return;
  }
  const SECS = [
    ["out", "Mancano", "sono finiti"],
    ["low", "Stanno finendo", "meglio ricomprarli"],
    ["ok", "Ci sono", "tutto a posto"],
  ];
  $("invSections").innerHTML = SECS.map(([st, title, sub]) => {
    const rows = list.filter((i) => status(i) === st);
    if (!rows.length) return "";
    const toBuy = rows.filter((i) => !i.onList).length;
    const act = st !== "ok" && toBuy > 1 ? `<button type="button" class="sec-act" data-allin="${st}">🛒 Tutti in lista</button>` : "";
    return `
    <div class="sec ${st}" id="sec-${st}">
      <div class="sec-h"><span class="sec-dot"></span>${title} <span class="count-pill">${rows.length}</span><small>${sub}</small>${act}</div>
      <div class="list">${rows.map((i) => {
        const isNew = !first && !seenInv.has(i.id);
        seenInv.add(i.id);
        return invRow(i, isNew);
      }).join("")}</div>
    </div>`;
  }).join("");
}

$("search").addEventListener("input", renderInventory);
$("cab").addEventListener("click", (e) => {
  if (e.target.closest("[data-edit]")) return;           // tocco su un prodotto: lo gestisce il click globale
  if (!e.target.closest(".cab-door") && doorOpen) return; // tocco dentro il mobile aperto
  setDoor(!doorOpen);
  haptic(12);
});
// il mobile si inclina un po' seguendo il dito / il mouse / il telefono
(function tilt() {
  const cab = $("cab");
  let raf = 0, rx = 0, ry = 0;
  const apply = () => { raf = 0; cab.style.setProperty("--rx", rx.toFixed(2) + "deg"); cab.style.setProperty("--ry", ry.toFixed(2) + "deg"); };
  const set = (x, y) => { rx = Math.max(-8, Math.min(8, x)); ry = Math.max(-10, Math.min(10, y)); if (!raf) raf = requestAnimationFrame(apply); };
  if (reduced) return;
  $("cabStage").addEventListener("pointermove", (e) => {
    const r = $("cabStage").getBoundingClientRect();
    set(-((e.clientY - r.top) / r.height - 0.5) * 10, ((e.clientX - r.left) / r.width - 0.5) * 14);
  });
  $("cabStage").addEventListener("pointerleave", () => set(0, 0));
  addEventListener("deviceorientation", (e) => {
    if (e.beta == null || $("tab-inv").classList.contains("hidden")) return;
    set(-(e.beta - 45) / 5, e.gamma / 4);
  });
})();
document.addEventListener("click", (e) => {
  const j = e.target.closest("[data-jump]");
  if (j) {
    const sec = $("sec-" + j.dataset.jump);
    if (sec) { sec.scrollIntoView({ behavior: "smooth", block: "start" }); sec.classList.remove("flash"); void sec.offsetWidth; sec.classList.add("flash"); }
    else toast({ ok: "Non c'è niente qui 🤷", low: "Niente sta finendo 👍", out: "Non manca niente 💚" }[j.dataset.jump]);
    haptic(5);
    return;
  }
  const a = e.target.closest("[data-allin]");
  if (a) {
    const todo = items.filter((i) => placeOf(i) === curPlace() && status(i) === a.dataset.allin && !i.onList);
    const undos = todo.map((i) => addToList(i, 1));
    burstFrom(a, ["🛒", "💖", "✨"]);
    haptic(15);
    toast(`🛒 ${todo.length} prodotti in lista`, { fn: () => undos.forEach((u) => u()) });
  }
});

// ---------- Trascina per spostare ----------
// tieni premuto un prodotto (nel mobile o nell'elenco) e lascialo su Frigo, Freezer, Dispensa, Casa o In lista
let drag = null, swallowClick = false;
$("tab-inv").addEventListener("pointerdown", (e) => {
  const el = e.target.closest("[data-edit]");
  if (!el || e.button > 0 || drag) return;
  const it = byId.get(el.dataset.edit);
  if (!it) return;
  drag = { it, el, pid: e.pointerId, mouse: e.pointerType === "mouse", x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY, active: false, target: null };
  if (!drag.mouse) drag.timer = setTimeout(startDrag, 300);   // col dito: pressione lunga (così lo scorrimento resta normale)
});
document.addEventListener("pointermove", (e) => {
  if (!drag || e.pointerId !== drag.pid) return;
  drag.x = e.clientX; drag.y = e.clientY;
  if (!drag.active) {
    const d = Math.hypot(drag.x - drag.x0, drag.y - drag.y0);
    if (drag.mouse && d > 6) startDrag();      // col mouse basta muoverlo
    else if (!drag.mouse && d > 10) endDrag();  // il dito si è mosso prima: sta scorrendo la pagina
    return;
  }
  moveGhost();
});
document.addEventListener("pointerup", (e) => { if (drag && e.pointerId === drag.pid) (drag.active ? dropDrag() : endDrag()); });
document.addEventListener("pointercancel", (e) => { if (drag && e.pointerId === drag.pid) endDrag(); });
// mentre trascini la pagina non deve scorrere
$("tab-inv").addEventListener("touchmove", (e) => { if (drag?.active) e.preventDefault(); }, { passive: false });
$("tab-inv").addEventListener("contextmenu", (e) => { if (drag) e.preventDefault(); });
// dopo aver trascinato, il "tocco" non deve aprire la scheda del prodotto
document.addEventListener("click", (e) => { if (swallowClick) { e.stopPropagation(); e.preventDefault(); swallowClick = false; } }, true);

function startDrag() {
  if (!drag || drag.active) return;
  clearTimeout(drag.timer);
  drag.active = true;
  hideToast();   // il messaggio in basso coprirebbe i posti dove lasciarlo
  const it = drag.it, from = placeOf(it);
  const g = document.createElement("div");
  g.className = "drag-ghost";
  g.innerHTML = `<span class="dg-e">${emo(it)}</span><span class="dg-n">${esc(it.name)}</span>`;
  document.body.appendChild(g);
  drag.ghost = g;
  drag.el.classList.add("dragging");
  document.body.classList.add("is-dragging");
  $("dock").querySelectorAll("[data-drop]").forEach((b) => {
    b.classList.toggle("here", b.dataset.drop === from || (b.dataset.drop === "list" && !!it.onList));
  });
  $("dockT").textContent = `Dove sposto ${it.name}?`;
  $("dock").classList.add("show");
  haptic(30);
  moveGhost();
}
function moveGhost() {
  drag.ghost.style.transform = `translate(${drag.x}px,${drag.y}px)`;
  const t = document.elementFromPoint(drag.x, drag.y)?.closest("[data-drop]") || null;
  const ok = t && !t.classList.contains("here") && !(t.dataset.drop === placeOf(drag.it));
  const target = ok ? t : null;
  if (target !== drag.target) {
    drag.target?.classList.remove("over");
    target?.classList.add("over");
    drag.target = target;
    if (target) haptic(8);
  }
}
function dropDrag() {
  const t = drag.target, it = byId.get(drag.it.id) || drag.it;
  if (t) {
    const to = t.dataset.drop;
    burstFrom(t, to === "list" ? ["🛒", "✨"] : [PLACES[to].icon, "✨", "💖"]);
    haptic(20);
    if (to === "list") {
      const undo = addToList(it, 1);
      toast(`🛒 ${it.name} in lista`, { fn: undo });
    } else {
      const from = placeOf(it);
      bumpId = it.id;
      save(it.id, { place: to });
      toast(`${PLACES[to].icon} ${it.name} spostato ${PLACES[to].to}`, { fn: () => save(it.id, { place: from }) });
    }
  }
  swallowClick = true;
  setTimeout(() => { swallowClick = false; }, 60);   // solo il "click" che arriva subito dopo il rilascio
  endDrag();
}
function endDrag() {
  if (!drag) return;
  clearTimeout(drag.timer);
  drag.ghost?.remove();
  drag.el.classList.remove("dragging");
  drag.target?.classList.remove("over");
  document.body.classList.remove("is-dragging");
  $("dock").classList.remove("show");
  drag = null;
}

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
["buyPlace", "editPlace"].forEach((id) => {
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

// ---------- Scrivimi: aggiungi a parole ----------
// «ho comprato 2 melanzane e 4 banane», «è finito il latte», «serve lo scottex»: ogni prodotto va al posto suo
const smartMode = () => (tab === "spesa" ? "list" : "add");
const SMART_EX = [
  "ho comprato 2 melanzane, un pacco di tortiglioni e 4 banane",
  "è finito il latte, sta finendo il caffè",
  "serve la carta igienica e lo scottex",
];
const MEASURE = new Set(["g", "kg", "l", "ml"]);
let smartTimer = null, smartRec = null;

function smartTabChanged() {
  $("smartText").placeholder = smartMode() === "list" ? "Es. serve latte e scottex" : "Es. ho preso 2 melanzane";
  $("smartRes").classList.add("hidden");
  renderSmartHelp();
  renderSmartPreview();
}

function smartActs(r, inv = r.inv, list = r.list) {
  const amt = r.unit ? `${fmt(r.n)} ${r.unit}` : fmt(r.n);
  const a = [];
  if (inv === "add") a.push(["ok", `✓ +${amt}`]);
  else if (inv === "set") a.push(["ok", `✓ ${amt}`]);
  else if (inv === "low") a.push(["low", "sta finendo"]);
  else if (inv === "out") a.push(["out", "finito"]);
  else if (inv === "use") a.push(["low", `−${amt}`]);
  else if (inv === "del") a.push(["out", "🗑️ elimina"]);
  if (list === "on") a.push(["list", r.hasN ? `🛒 ×${amt}` : "🛒 in lista"]);
  else if (list === "off") a.push(["muted", "via dalla lista"]);
  return a;
}
const smartWhere = (r) => r.place || (r.item ? placeOf(r.item) : r.prodPlace) || "dispensa";
const badge = ([c, t]) => `<i class="${c}">${esc(t)}</i>`;

function renderSmartHelp() {
  const show = document.activeElement === $("smartText") && !$("smartText").value.trim();
  $("smartHelp").classList.toggle("hidden", !show);
  if (!show) return;
  $("smartHelp").innerHTML = `<div class="sh-t">Scrivimi come a una persona, anche con errori: metto tutto al posto giusto ✨</div>
    ${SMART_EX.map((x) => `<button type="button" class="sh-ex" data-ex="${esc(x)}">«${esc(x)}»</button>`).join("")}
    <div class="sh-t small">Solo i nomi? ${smartMode() === "list" ? "Li metto nella lista della spesa 🛒" : "Li segno come comprati ✓"}</div>`;
}

function renderSmartPreview() {
  const text = $("smartText").value;
  $("smartSend").disabled = !text.trim();
  if (!text.trim()) { $("smartPrev").classList.add("hidden"); return; }
  const rows = parseMessage(text, items, smartMode(), curPlace());
  $("smartPrev").classList.remove("hidden");
  $("smartPrev").innerHTML = rows.length
    ? `<span class="sp-h">Ho capito:</span>` + rows.map((r) => {
      const w = smartWhere(r);
      return `<span class="sp-chip"><span>${emojiFor(r.name, w)}</span><b>${esc(r.name)}</b>${smartActs(r).map(badge).join("")}<span class="sp-pl">${PLACES[w]?.icon || ""}</span></span>`;
    }).join("")
    : `<span class="sp-h">Scrivi i prodotti, anche con errori: li sistemo io ✨</span>`;
}

function autoGrow() {
  const t = $("smartText");
  t.style.height = "";
  if (!t.value) return;
  t.style.height = "auto";
  t.style.height = Math.min(t.scrollHeight, 132) + "px";
}

$("smartText").addEventListener("input", () => {
  autoGrow();
  renderSmartHelp();
  clearTimeout(smartTimer);
  smartTimer = setTimeout(renderSmartPreview, 120);
});
$("smartText").addEventListener("focus", () => { renderSmartHelp(); $("smartRes").classList.add("hidden"); });
$("smartText").addEventListener("blur", () => setTimeout(renderSmartHelp, 150));
$("smartText").addEventListener("keydown", (e) => {
  if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); submitSmart(); }
});
$("smartForm").onsubmit = (e) => { e.preventDefault(); submitSmart(); };
$("smartHelp").addEventListener("pointerdown", (e) => { if (e.target.closest("[data-ex]")) e.preventDefault(); });
$("smartHelp").addEventListener("click", (e) => {
  const b = e.target.closest("[data-ex]");
  if (!b) return;
  $("smartText").value = b.dataset.ex;
  autoGrow();
  renderSmartHelp();
  renderSmartPreview();
  haptic(5);
});

// detta a voce (dove il telefono lo permette)
const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
if (SpeechRec) {
  $("smartMic").classList.remove("hidden");
  $("smartMic").onclick = () => {
    if (smartRec) { smartRec.stop(); return; }
    const t = $("smartText");
    const base = t.value.trim() ? t.value.trim() + ", " : "";
    try {
      smartRec = new SpeechRec();
      smartRec.lang = "it-IT";
      smartRec.interimResults = true;
      smartRec.onresult = (e) => {
        t.value = base + Array.from(e.results).map((r) => r[0].transcript).join(" ");
        autoGrow();
        renderSmartPreview();
      };
      smartRec.onerror = (e) => {
        if (e.error === "not-allowed" || e.error === "service-not-allowed") toast("🎤 Permetti l'uso del microfono per dettare");
      };
      smartRec.onend = () => { smartRec = null; $("smartMic").classList.remove("rec"); };
      smartRec.start();
      $("smartMic").classList.add("rec");
      haptic(10);
    } catch (err) { console.error(err); smartRec = null; }
  };
}

function submitSmart() {
  const text = $("smartText").value.trim();
  if (!text || !user) return;
  let rows = parseMessage(text, items, smartMode(), curPlace());
  const plain = text.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  // «ho preso tutto»: tutta la lista è comprata
  if (!rows.length && /(comprat|pres)[oaie] tutto|tutto (comprato|preso)/.test(plain)) {
    rows = items.filter((i) => i.onList).map((it) => ({
      name: it.name, surf: it.name, item: it, prodPlace: placeOf(it), place: null, inv: "add", list: null,
      n: num(it.listQty, 1) || 1, hasN: true, unit: "", kind: "", fuzzy: false,
    }));
  }
  if (!rows.length) { toast("🤔 Non ho trovato prodotti: prova a scrivere i nomi"); return; }
  applySmart(rows);
  $("smartText").value = "";
  autoGrow();
  renderSmartPreview();
  $("smartText").blur();
}

function applySmart(rows) {
  const by = firstName(user);
  const wasOnList = items.filter((i) => i.onList).length;
  const work = new Map(), fresh = new Map(), dels = new Map(), out = [];
  rows.forEach((r) => {
    const where = smartWhere(r);
    let it = r.item ? byId.get(r.item.id) || r.item : findByName(r.name);
    if (it && dels.has(it.id)) it = null;
    const key = norm(r.name);
    let w = it ? work.get(it.id) : fresh.get(key);
    const makes = ["add", "set", "low", "out"].includes(r.inv) || r.list === "on";
    if (!w) {
      if (it) { w = { it, cur: { ...it }, data: {}, prev: {} }; work.set(it.id, w); }
      else if (makes) {
        w = { isNew: true, ref: doc(itemsCol), cur: { name: r.name, nameLower: key, qty: 0, unit: "", low: 1, place: where, onList: false, listQty: 0 } };
        fresh.set(key, w);
      } else { out.push({ r, where, skip: r.list === "off" ? "non era in lista" : "non c'era" }); return; }
    }
    const set = (k, v) => {
      if (!w.isNew) { if (!(k in w.prev)) w.prev[k] = w.it[k] ?? null; w.data[k] = v; }
      w.cur[k] = v;
    };
    const c = w.cur, q = num(c.qty), lowT = num(c.low, 1), iu = String(c.unit || "").trim().toLowerCase();
    let inv = r.inv, list = r.list;
    // «togli il latte» nella Spesa o se è in lista = toglilo dalla lista
    if (inv === "del" && (list === "off" || c.onList || tab === "spesa")) { inv = null; list = "off"; }
    if (inv === "del") {
      if (w.isNew) return;
      work.delete(w.it.id);
      dels.set(w.it.id, w.it);
      out.push({ r, where: placeOf(w.it), name: w.it.name, del: true });
      return;
    }
    if (r.place && !w.isNew && placeOf(c) !== r.place) set("place", r.place);
    if (inv === "add") {
      if (r.kind === "m") {
        if (iu === r.unit) set("qty", q + r.n);
        else if (!iu && q <= 0) { set("qty", r.n); set("unit", r.unit); }
        else if (iu === "kg" && r.unit === "g") set("qty", q + r.n / 1000);
        else if (iu === "g" && r.unit === "kg") set("qty", q + r.n * 1000);
        else if (iu === "l" && r.unit === "ml") set("qty", q + r.n / 1000);
        else if (iu === "ml" && r.unit === "l") set("qty", q + r.n * 1000);
        else set("qty", q + 1);
      } else if (MEASURE.has(iu)) set("qty", q <= lowT ? Math.max(lowT * 2, lowT + 1) : q);  // «ho comprato la farina»: non so quanta, la segno come presente
      else set("qty", q + r.n);
      if (c.onList && list !== "on") { set("onList", false); set("listQty", 0); set("listAmt", ""); set("listFor", []); }
    } else if (inv === "set") {
      if (r.hasN) { set("qty", r.n); if (r.kind === "m" && !iu) set("unit", r.unit); }
      else if (q <= lowT) set("qty", lowT + 1);
    } else if (inv === "low") {
      if (lowT > 0) set("qty", lowT); else { set("qty", 1); set("low", 1); }
    } else if (inv === "out") set("qty", 0);
    else if (inv === "use") set("qty", Math.max(0, q - (r.kind === "m" && iu !== r.unit ? 1 : r.n)));
    if (list === "on") {
      const was = !!c.onList;
      set("onList", true);
      set("listQty", r.kind === "m" ? Math.max(1, was ? num(c.listQty) : 1) : (was ? num(c.listQty) : 0) + r.n);
      set("listBy", by);
      if (r.kind === "m") set("listAmt", mergeAmt(was ? c.listAmt : "", amtText(r.n, r.unit)));
    } else if (list === "off") {
      if (!c.onList && !inv) { out.push({ r, where, name: c.name, skip: "non era in lista" }); return; }
      set("onList", false); set("listQty", 0); set("listAmt", ""); set("listFor", []);
    }
    out.push({ r, w, inv, list });
  });

  const batch = writeBatch(db);
  let n = 0;
  work.forEach((w, id) => { if (Object.keys(w.data).length) { batch.update(doc(db, "items", id), stamp(w.data)); n++; } });
  fresh.forEach((w) => { batch.set(w.ref, stamp(w.cur)); n++; });
  dels.forEach((it, id) => { batch.delete(doc(db, "items", id)); n++; });
  const undo = () => {
    const b = writeBatch(db);
    work.forEach((w, id) => { if (Object.keys(w.prev).length) b.update(doc(db, "items", id), stamp(w.prev)); });
    fresh.forEach((w) => b.delete(w.ref));
    dels.forEach((it, id) => { const d = { ...it }; delete d.id; b.set(doc(db, "items", id), d); });
    b.commit().catch((e) => { console.error(e); toast("Errore: " + e.message); });
    $("smartRes").classList.add("hidden");
    haptic(10);
    toast("↩️ Annullato");
  };
  if (n) {
    batch.commit().catch((e) => { console.error(e); toast("Errore: " + e.message); });  // offline: si salva appena torna la rete
    burstFrom($("smartSend"), ["✨", "💖", "🛒", "🧺"]);
    haptic(20);
  }
  showSmartResult(out, n ? undo : null);
  const nowOnList = [...work.values()].reduce((a, w) => a + (w.cur.onList ? 1 : 0), 0) +
    items.filter((i) => i.onList && !work.has(i.id) && !dels.has(i.id)).length + [...fresh.values()].filter((w) => w.cur.onList).length;
  if (wasOnList && !nowOnList) setTimeout(celebrate, 300);   // spesa finita!
}

function showSmartResult(out, undo) {
  const done = out.filter((o) => !o.skip).length;
  const toList = [];
  const rowsHtml = out.map((o) => {
    const name = o.w ? o.w.cur.name : o.name || o.r.name;
    const where = o.w ? placeOf(o.w.cur) : o.where;
    const P = PLACES[where] || PLACES.frigo;
    const id = o.w ? (o.w.isNew ? o.w.ref.id : o.w.it.id) : "";
    const badges = o.skip ? badge(["muted", o.skip]) : o.del ? badge(["out", "🗑️ eliminato"]) : smartActs(o.r, o.inv, o.list).map(badge).join("");
    if (id && (o.inv === "out" || o.inv === "low") && !o.w.cur.onList) toList.push(id);
    const note = o.r.fuzzy ? `hai scritto «${esc(o.r.surf)}»` : o.w?.isNew ? "nuovo prodotto" : "";
    return `<div class="sr-row${o.skip ? " skip" : ""}">
      <span class="sr-e">${emojiFor(name, where)}</span>
      <div class="sr-info"><b>${esc(name)}</b>${note ? `<small>${note}</small>` : ""}
        <div class="sr-b">${badges}<span class="sr-pl">${P.icon} ${P.name}</span></div></div>
      ${id && !o.del ? `<button type="button" class="icon-btn" data-sedit="${id}" aria-label="Correggi">✏️</button>` : ""}
    </div>`;
  }).join("");
  $("smartRes").innerHTML = `
    <div class="sr-h"><b>${done ? "✓ Fatto!" : "🤔 Niente da cambiare"}</b>
      <span>${done ? `${done} prodott${done === 1 ? "o" : "i"}` : ""}</span>
      ${undo ? `<button type="button" class="sr-undo" id="srUndo">↩️ Annulla</button>` : ""}
      <button type="button" class="sr-x" id="srClose" aria-label="Chiudi">✕</button></div>
    ${rowsHtml}
    ${toList.length ? `<button type="button" class="btn wide" id="srList">🛒 Metti in lista anche ${toList.length === 1 ? "questo" : `questi ${toList.length}`}</button>` : ""}`;
  $("smartRes").classList.remove("hidden");
  $("smartRes").classList.remove("in"); void $("smartRes").offsetWidth; $("smartRes").classList.add("in");
  $("srClose").onclick = () => $("smartRes").classList.add("hidden");
  if (undo) $("srUndo").onclick = undo;
  if (toList.length) $("srList").onclick = () => {
    const undos = toList.map((id) => byId.get(id)).filter((it) => it && !it.onList).map((it) => addToList(it, 1));
    $("srList").remove();
    haptic(15);
    toast(`🛒 ${undos.length} in lista`, { fn: () => undos.forEach((u) => u()) });
  };
}
$("smartRes").addEventListener("click", (e) => {
  const b = e.target.closest("[data-sedit]");
  if (!b) return;
  const it = byId.get(b.dataset.sedit);
  if (it) openEdit(it);
});
smartTabChanged();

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
  const P = PLACES[curPlace()];
  $("addSheetTitle").textContent = `${P.icon} ${P.add}`;
  $("fName").placeholder = P.ph;
  $("fName").value = ""; $("fQty").value = 1; $("fUnit").value = ""; $("fLow").value = 1;
  $("invEmoji").textContent = P.icon;
  openSheet("addSheet");
  setTimeout(() => $("fName").focus(), 120);
};
$("fName").addEventListener("input", () => popEmoji($("invEmoji"), previewEmoji($("fName").value, curPlace(), PLACES[curPlace()].icon)));
attachAutocomplete($("fName"), $("acInv"), () => curPlace(), () => { popEmoji($("invEmoji"), emojiFor($("fName").value, curPlace())); $("fName").blur(); });
$("addInvForm").onsubmit = (e) => {
  e.preventDefault();
  const place = curPlace();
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

// ---------- Suggerimenti: ricette ----------
const CAT = Object.fromEntries(CATEGORIES.map((c) => [c.id, c]));
const R_FILTERS = [
  ["all", "✨ Tutte"], ["can", "✅ Puoi farle ora"], ["almost", "🤏 Manca poco"], ["af", "🌀 Friggitrice ad aria"],
  ["tt", "📱 Virali sui social"], ["fast", "⚡ Veloci"], ["fav", "❤️ Preferite"],
];
const tagBadges = (r) => r.tags.map((t) => `<span class="r-tag t-${t}">${TAGS[t].emoji} ${TAGS[t].name}</span>`).join("");

// il prodotto di casa che corrisponde a un ingrediente (anche "Parmigiano" ↔ "Parmigiano Reggiano")
function matchItem(ing) {
  let best = null;
  const better = (it) => !best || (status(best) === "out" && status(it) !== "out");
  for (const a of ing.alts) {
    const it = findByName(a);
    if (it && better(it)) best = it;
  }
  if (best && status(best) !== "out") return best;
  for (const a of ing.alts) {
    const n = norm(a);
    for (const it of items) {
      if ((n.startsWith(it.nameLower + " ") || it.nameLower.startsWith(n + " ")) && better(it)) best = it;
    }
  }
  return best;
}

// have = c'è · low = sta finendo · inlist = finito ma già in lista · out = finito · unknown = non lo segnate
function ingState(ing) {
  if (ingMemo.has(ing)) return ingMemo.get(ing);
  const res = ingStateRaw(ing);
  ingMemo.set(ing, res);
  return res;
}
function ingStateRaw(ing) {
  const it = matchItem(ing);
  if (!it) return { st: "unknown", it: null };
  const s = status(it);
  if (s === "ok") return { st: "have", it };
  if (s === "low") return { st: "low", it };
  return { st: it.onList ? "inlist" : "out", it };
}

function recipeScore(r) {
  const main = r.ingredients.filter((i) => !i.qb);
  const have = main.filter((i) => { const s = ingState(i).st; return s === "have" || s === "low"; }).length;
  return { have, total: main.length, missing: main.length - have };
}

const amtText = (qty, unit) => {
  const q = qty >= 10 ? Math.round(qty) : Math.round(qty * 10) / 10;
  return `${fmt(q)} ${unit}`.trim();
};
const scaled = (ing, serv) => (ing.qb ? "q.b." : amtText(ing.qty * serv / 2, ing.unit));

function renderIdee() {
  const q = norm($("rSearch").value);
  $("rFilters").innerHTML = R_FILTERS.map(([id, label]) =>
    `<button type="button" class="chip-f ${rFilter === id ? "on" : ""}" data-rf="${id}">${label}</button>`).join("");
  $("rCats").innerHTML = [`<button type="button" class="chip-c ${!rCat ? "on" : ""}" data-rc="">🍽️ Tutte le categorie</button>`]
    .concat(CATEGORIES.map((c) => `<button type="button" class="chip-c ${rCat === c.id ? "on" : ""}" data-rc="${c.id}" style="--h:${c.h}">${c.emoji} ${c.name}</button>`)).join("");

  const scored = RECIPES.map((r, idx) => ({ r, idx, sc: recipeScore(r) }));
  const canN = scored.filter((x) => x.sc.missing === 0).length;
  $("ideeSub").textContent = `${RECIPES.length} ricette · dosi per 2` + (loaded && canN ? ` · ${canN} le potete fare subito` : "");

  const list = scored.filter(({ r, sc }) => {
    if (rCat && r.cat !== rCat) return false;
    if (rFilter === "can" && sc.missing) return false;
    if (rFilter === "almost" && !(sc.missing >= 1 && sc.missing <= 2)) return false;
    if (rFilter === "fast" && r.min > 20) return false;
    if (rFilter === "fav" && !favs.has(r.id)) return false;
    if (TAGS[rFilter] && !r.tags.includes(rFilter)) return false;
    if (q && !norm(r.name).includes(q) && !r.ingredients.some((i) => i.alts.some((a) => norm(a).includes(q)))) return false;
    return true;
  }).sort((a, b) => a.sc.missing - b.sc.missing || a.idx - b.idx);
  renderIdee.list = list.map((x) => x.r);

  $("rCount").textContent = list.length;
  $("rGrid").innerHTML = list.length ? list.map(({ r, sc }) => {
    const c = CAT[r.cat];
    const pct = sc.total ? Math.round((sc.have / sc.total) * 100) : 0;
    const can = sc.missing === 0;
    const label = can ? "✅ Avete tutto" : sc.have ? `Avete ${sc.have} su ${sc.total}` : `${sc.total} ingredienti`;
    return `
    <button type="button" class="r-card ${can ? "can" : ""}" data-recipe="${r.id}" style="--h:${c.h}">
      ${favs.has(r.id) ? '<span class="r-fav">❤️</span>' : ""}
      <span class="r-emoji">${r.emoji}</span>
      <span class="r-name">${esc(r.name)}</span>
      <span class="r-meta">⏱ ${r.min} min · ${c.emoji} ${esc(c.name)}</span>
      ${r.tags.length ? `<span class="r-tags">${r.tags.map((t) => `<span class="r-tag t-${t}">${TAGS[t].emoji}</span>`).join("")}</span>` : ""}
      <span class="r-bar"><i style="width:${pct}%"></i></span>
      <span class="r-have">${label}</span>
    </button>`;
  }).join("") : emptyBox(rFilter === "fav" ? "🤍" : "🍳",
    rFilter === "fav" ? "Nessuna preferita" : "Nessuna ricetta",
    rFilter === "fav" ? "Apri una ricetta e tocca il cuore" : rFilter === "can" ? "Segnate cosa avete in Frigo e Dispensa, o prova “Manca poco”" : "Prova a cercare qualcos'altro");
}

$("rSearch").addEventListener("input", renderIdee);
document.addEventListener("click", (e) => {
  const f = e.target.closest("[data-rf]");
  const c = e.target.closest("[data-rc]");
  const card = e.target.closest("[data-recipe]");
  if (f) { rFilter = f.dataset.rf; haptic(5); renderIdee(); }
  else if (c) {
    rCat = c.dataset.rc; haptic(5); renderIdee();
    $("rCats").querySelector(".on")?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  } else if (card) openRecipe(RECIPES.find((r) => r.id === card.dataset.recipe));
});

// 🎲 "Cosa cuciniamo?": prima scegli la categoria, poi il dado pesca (meglio se avete già gli ingredienti)
let diceKey = null;
const DICE_EXTRA = [["all", "🎲", "Qualsiasi"], ["af", "🌀", "Friggitrice ad aria"], ["tt", "📱", "Virali"], ["fast", "⚡", "Veloci"]];
function dicePool(key, onlyHave) {
  let pool = RECIPES.filter((r) => key === "all" || r.cat === key || r.tags.includes(key) || (key === "fast" && r.min <= 20));
  if (onlyHave) {
    const near = pool.filter((r) => recipeScore(r).missing <= 2);
    if (near.length) pool = near; else toast("Con quello che avete non c'è niente qui: pesco tra tutte 🤷");
  }
  return pool;
}
function pickWeighted(pool, avoid) {
  const list = pool.length > 1 ? pool.filter((r) => r !== avoid) : pool;
  const w = list.map((r) => { const s = recipeScore(r); return 1 + (s.total ? (s.have / s.total) * 4 : 0); });
  let x = Math.random() * w.reduce((a, b) => a + b, 0);
  return list.find((_, i) => (x -= w[i]) <= 0) || list[0];
}
$("diceBtn").onclick = () => {
  $("diceGrid").innerHTML = DICE_EXTRA.map(([k, e, n]) => `<button type="button" class="dice-opt ${k === "all" ? "wide" : ""}" data-dice="${k}"><span>${e}</span>${n}</button>`)
    .concat(CATEGORIES.map((c) => `<button type="button" class="dice-opt" data-dice="${c.id}" style="--h:${c.h}"><span>${c.emoji}</span>${esc(c.name)}</button>`)).join("");
  $("diceBig").textContent = "🎲";
  $("diceBig").classList.remove("rolling");
  openSheet("diceSheet");
};
$("diceGrid").addEventListener("click", (e) => {
  const b = e.target.closest("[data-dice]");
  if (!b || $("diceBig").classList.contains("rolling")) return;
  diceKey = b.dataset.dice;
  const pool = dicePool(diceKey, $("diceHave").checked);
  const r = pickWeighted(pool);
  const big = $("diceBig");
  big.classList.add("rolling");
  haptic(20);
  if (reduced) { $("diceSheet").close(); openRecipe(r, true); return; }
  let n = 0;
  const spin = setInterval(() => { big.textContent = pool[Math.floor(Math.random() * pool.length)].emoji; if (++n > 7) clearInterval(spin); }, 60);
  setTimeout(() => { clearInterval(spin); big.textContent = r.emoji; }, 520);
  setTimeout(() => { big.classList.remove("rolling"); $("diceSheet").close(); openRecipe(r, true); }, 700);
});
// dentro la ricetta: 🎲 un'altra della stessa categoria
$("rReroll").onclick = () => {
  if (!diceKey) return;
  const r = pickWeighted(dicePool(diceKey, $("diceHave").checked), shownRecipe);
  const b = $("rReroll");
  b.classList.remove("roll"); void b.offsetWidth; b.classList.add("roll");
  haptic(15);
  openRecipe(r, true);
};

function openRecipe(r, fromDice) {
  if (!r) return;
  if (!fromDice) diceKey = null;
  shownRecipe = r;
  $("rServ").value = 2;
  // preselezionati: quello che è finito o che non segnate (tranne sale, olio & co.)
  rChecked = r.ingredients.map((ing) => {
    const st = ingState(ing).st;
    return st === "out" || (st === "unknown" && !ing.qb);
  });
  $("rSteps").innerHTML = r.steps.map((s, i) => `<li data-stepi="${i}"><span class="sn">${i + 1}</span><span>${esc(s)}</span></li>`).join("");
  renderRecipeSheet();
  if (!$("recipeSheet").open) openSheet("recipeSheet");
  $("recipeSheet").scrollTop = 0;
}

function renderRecipeSheet() {
  const r = shownRecipe;
  if (!r) return;
  const c = CAT[r.cat];
  const serv = Math.max(1, Math.round(num($("rServ").value, 2)));
  $("rEmoji").textContent = r.emoji;
  $("rTitle").textContent = r.name;
  $("rMeta").innerHTML = `⏱ ${r.min} min · ${c.emoji} ${esc(c.name)}` + (r.tags.length ? `<div class="r-tags">${tagBadges(r)}</div>` : "");
  $("recipeSheet").style.setProperty("--h", c.h);
  $("rReroll").classList.toggle("hidden", !diceKey);
  $("rFav").textContent = favs.has(r.id) ? "❤️" : "🤍";
  $("rFav").classList.toggle("on", favs.has(r.id));
  const sc = recipeScore(r);
  $("rHave").textContent = sc.missing === 0 ? "✅ avete tutto!" : `avete ${sc.have} su ${sc.total}`;
  const TAG = { have: "✓ c'è", low: "! sta finendo", inlist: "🛒 già in lista", out: "✕ finito", unknown: "" };
  $("rIng").innerHTML = r.ingredients.map((ing, i) => {
    const { st, it } = ingState(ing);
    const where = it ? PLACES[placeOf(it)].in : "";
    const tag = st === "unknown" ? (ing.qb ? "" : "non segnato in casa") : `${TAG[st]}${st === "have" || st === "low" ? " " + where : ""}`;
    const alt = ing.alts.length > 1 ? `<small class="alt">o ${ing.alts.slice(1).map(esc).join(", ")}</small>` : "";
    return `
    <label class="ing ${st}">
      <input type="checkbox" data-ing="${i}" ${rChecked[i] ? "checked" : ""}>
      <span class="ie">${emojiFor(ing.name, productInfo(ing.name)?.place || "dispensa")}</span>
      <span class="in"><b>${esc(ing.name)}</b>${tag ? `<small class="is">${esc(tag)}</small>` : ""}${alt}</span>
      <span class="iq">${esc(scaled(ing, serv))}</span>
    </label>`;
  }).join("");
  const n = rChecked.filter(Boolean).length;
  $("rAdd").disabled = !n;
  $("rAdd").textContent = n ? `🛒 Metti ${n} ingredient${n === 1 ? "e" : "i"} in lista` : "Seleziona cosa comprare";
}

$("rIng").addEventListener("change", (e) => {
  const cb = e.target.closest("[data-ing]");
  if (!cb) return;
  rChecked[+cb.dataset.ing] = cb.checked;
  haptic(5);
  renderRecipeSheet();
});
$("rServ").addEventListener("input", () => { if (num($("rServ").value) < 1) $("rServ").value = 1; renderRecipeSheet(); });
$("rSel").addEventListener("click", (e) => {
  const b = e.target.closest("[data-sel]");
  if (!b || !shownRecipe) return;
  rChecked = shownRecipe.ingredients.map((ing) => {
    const st = ingState(ing).st;
    return b.dataset.sel === "all" ? true : b.dataset.sel === "none" ? false : (st === "out" || st === "unknown");
  });
  haptic(5);
  renderRecipeSheet();
});
$("rSteps").addEventListener("click", (e) => {
  const li = e.target.closest("[data-stepi]");
  if (li) { li.classList.toggle("done"); haptic(8); }
});
$("rFav").onclick = () => {
  const r = shownRecipe;
  if (!r) return;
  const on = !favs.has(r.id);
  on ? favs.add(r.id) : favs.delete(r.id);
  setDoc(doc(db, "meta", "recipes"), { fav: on ? arrayUnion(r.id) : arrayRemove(r.id) }, { merge: true })
    .catch((err) => { console.error(err); toast("Errore: " + err.message); });
  if (on) burstFrom($("rFav"), ["❤️", "💖", "💕"]);
  haptic(12);
  renderRecipeSheet();
  renderIdee();
};

// unisce le quantità in lista: "180 g" + "200 g" = "380 g"; unità diverse restano separate
function mergeAmt(old, add) {
  if (!add) return old || "";
  if (!old) return add;
  const m = add.match(/^([\d,]+) (.+)$/);
  const parts = old.split(" + ");
  if (m) {
    const k = parts.findIndex((p) => p.endsWith(" " + m[2]) && /^[\d,]+ /.test(p));
    if (k >= 0) {
      parts[k] = amtText(num(parts[k]) + num(m[1]), m[2]);
      return parts.join(" + ");
    }
  }
  return parts.concat(add).join(" + ");
}

$("rAdd").onclick = () => {
  const r = shownRecipe;
  if (!r) return;
  const serv = Math.max(1, Math.round(num($("rServ").value, 2)));
  const undos = [];
  let n = 0;
  r.ingredients.forEach((ing, i) => {
    if (!rChecked[i]) return;
    const amt = ing.qb ? "" : amtText(ing.qty * serv / 2, ing.unit);
    const pieces = !ing.qb && ing.unit === "pz" ? Math.max(1, Math.ceil(ing.qty * serv / 2 - 1e-9)) : 1;
    const it = matchItem(ing);
    if (it) {
      const prev = pick(it, ["onList", "listQty", "listBy", "listAmt", "listFor"]);
      const was = !!it.onList;
      save(it.id, {
        onList: true,
        listQty: was ? (ing.unit === "pz" ? num(it.listQty) + pieces : Math.max(1, num(it.listQty))) : pieces,
        listBy: firstName(user),
        listAmt: mergeAmt(was ? it.listAmt : "", amt),
        listFor: [...new Set([...(was ? it.listFor || [] : []), r.name])],
      });
      undos.push(() => save(it.id, prev));
    } else {
      const id = create({
        name: ing.name, nameLower: norm(ing.name), qty: 0, unit: "", low: 1,
        place: productInfo(ing.name)?.place || "dispensa",
        onList: true, listQty: pieces, listBy: firstName(user), listAmt: amt, listFor: [r.name],
      });
      undos.push(() => remove(id));
    }
    n++;
  });
  if (!n) return;
  burstFrom($("rAdd"), ["🛒", "💖", "✨", r.emoji]);
  haptic(20);
  $("recipeSheet").close();
  toast(`🛒 ${n} ingredient${n === 1 ? "e" : "i"} per ${r.name} in lista`, { fn: () => undos.forEach((u) => u()) });
};
