// "Scrivimi": capisce i messaggi scritti come a una persona, anche con errori di battitura.
//   «ho comprato 2 melanzne un pacco di pasta tortiglioni e 4 banane»
//   «è finito il latte, sta finendo il caffè»   «serve la carta igienica e lo scottex»
// parseMessage() restituisce l'elenco di cosa fare; le scritture sul database le fa app.js.
import { PRODUCTS, POPULAR } from "./products.js?v=10";

const deacc = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "");
const words = (s) => s.split(" ").filter(Boolean);
const setOf = (s) => new Set(words(s));

// ---------- Parole ----------
// non contano per riconoscere un prodotto
const STOP = setOf("il lo la i gli le l un uno una del dello della dei degli delle dell di d da dal dallo dalla dai dagli dalle " +
  "al allo alla ai agli alle all a e ed per con in nel nello nella nei negli nelle sul sullo sulla sui sugli sulle");
// riempitivi del messaggio: si saltano
const FILLER = new Set([...STOP, ...words(
  "anche pure ancora altro altra altri altre nuovo nuova nuovi nuove po qualche ci ne mi ti ce se si che " +
  "io tu lui lei noi voi ho hai ha abbiamo avete hanno sono sei siamo siete era poi ok okay allora ciao amore tesoro " +
  "grazie favore perfavore pls please sia tutto tutta tutti tutte solo sola soli giusto ecco eh ah oh beh dai x " +
  "metti mettere mettilo mettila mettili mettile mettici aggiungi aggiungere aggiungilo aggiungila aggiungili aggiungile " +
  "inserisci segna segnalo segnala segnali scrivi scrivilo segnati oggi ieri domani stamattina stasera adesso ora appena gia " +
  "mio mia miei mie tuo tua nostro nostra nostri nostre quello quella quelli quelle questo questa questi queste " +
  "cosa cose roba prodotto prodotti qualcosa tipo vero proprio davvero molto tanto tanta tanti tante c n s era erano " +
  "congelare congela congelalo congelala congelali congelale")]);
const SEP = setOf("e ed poi piu oppure o + & / , ; :");
const BREAK = setOf("ma pero invece mentre");
// parole generiche che si possono aggiungere al nome ("pasta tortiglioni" = Tortiglioni)
const HEAD = setOf("pasta formaggio carne pesce verdura verdure frutta salumi affettato affettati prodotto crema detersivo succo");
// aggettivi e luoghi: non sono prodotti, non pesano
const SOFT = setOf("fresco fresca freschi fresche bio biologico biologica biologici biologiche grande grandi piccolo piccola piccoli " +
  "piccole buono buona buoni buone classico classica classici classiche normale normali solito solita soliti solite medio media " +
  "mini maxi famiglia offerta marca gusto vari varie misto mista intero intera light leggero leggera " +
  "maturo matura maturi mature rosso rossa rossi rosse verde verdi giallo gialla gialli gialle bianco bianca bianchi bianche " +
  "nero nera neri nere dolce dolci piccante magro magra grasso morbido morbida croccante croccanti secco secca secchi secche " +
  "surgelato surgelata surgelati surgelate congelato congelata congelati congelate scontato scontata buonissimo " +
  "frigo frigorifero freezer congelatore surgelatore dispensa credenza casa bagno cucina ripostiglio lavanderia mobiletto");

const NUMW = {
  un: 1, uno: 1, una: 1, "un'": 1, due: 2, tre: 3, quattro: 4, cinque: 5, sei: 6, sette: 7, otto: 8, nove: 9, dieci: 10,
  undici: 11, dodici: 12, tredici: 13, quattordici: 14, quindici: 15, sedici: 16, venti: 20, trenta: 30, quaranta: 40,
  cinquanta: 50, cento: 100, duecento: 200, trecento: 300, cinquecento: 500, mille: 1000, mezzo: 0.5, mezza: 0.5,
};
const MULT = { paio: 2, dozzina: 12, dozzine: 12 };
const UNITS = {};
const defU = (list, unit, kind, f = 1) => words(list).forEach((w) => (UNITS[w] = { unit, kind, f }));
defU("g gr grammi grammo", "g", "m");
defU("kg chili chilo kili kilo chilogrammi chilogrammo", "kg", "m");
defU("etto etti", "g", "m", 100);
defU("l lt litro litri", "l", "m");
defU("ml millilitri", "ml", "m");
defU("cl", "ml", "m", 10);
defU("pacco pacchi pacchetto pacchetti confezione confezioni conf scatola scatole scatoletta scatolette barattolo barattoli " +
  "vasetto vasetti bottiglia bottiglie lattina lattine busta buste bustina bustine sacchetto sacchetti sacco rotolo rotoli " +
  "tubetto tubetti vaschetta vaschette flacone flaconi brick cartone cartoni mazzo mazzi cespo cespi rete retina retine pezzo " +
  "pezzi pz fetta fette spicchio spicchi cassa casse fardello fardelli capsula capsule tavoletta tavolette", "", "c");

// ---------- Frasi che dicono cosa fare ----------
// [codice, frase]: le frasi sono scritte senza accenti, parola per parola (c'è → "c' e")
const V = "(ho |abbiamo |hai |ha |hanno |avete |io |e |sono |siamo )?(appena |gia |anche )?";
const MARKERS = [
  ["unl", "(dalla|dalle|dall') (lista|spesa)|non (serve|servono|ci serve|ci servono) piu"],
  ["del", "(togli|rimuovi|elimina|cancella|leva)(lo|la|li|le)?|togliere|rimuovere|eliminare|cancellare|levare"],
  ["lst", "da (ri)?(comprare|prendere)"],
  ["lst", "(metti|mettere|aggiungi|aggiungere|segna|scrivi|rimetti)(lo|la|li|le|ci)?( anche)? (in|nella|alla|sulla|nell') (lista|spesa)( della spesa)?"],
  ["lst", "(in|nella|alla|sulla) lista( della spesa)?"],
  ["add", V + "(fatto la spesa|tornat[oaie] dalla spesa)"],
  ["lst", "lista( della spesa)?|(ci )?serv(e|ono|irebbe|irebbero|iranno|ira)|ci (vuole|vogliono)|occorr(e|ono)|" +
    "bisogna (ri)?(comprare|prendere)|(dobbiamo|devo|devi|dovete|dovremmo|dovresti) (ri)?(comprare|prendere)|" +
    "(ri)?compra(re|lo|la|li|le|ne)?|prendi(lo|la|li|le|ne)?|prendere|ricordati( di)?( (ri)?(comprare|prendere))?|(la |per la )?spesa"],
  ["add", V + "(ri)?(comprat|pres|acquistat|aggiunt|mess|portat|rifornit|riempit|recuperat|arrivat|regalat|ricevut)[oaie]"],
  ["low", "(e |sono )?(stanno|sta) (per )?finendo|(e |sono )?(stanno|sta) per finire|(e |sono )?quasi (finit|esaurit|vuot|terminat)[oaie]|" +
    "in esaurimento|agli sgoccioli|(ne )?(resta|rimane|restano|rimangono|e rimast[oaie]|sono rimast[ie]|c' e|ce n' e|ce ne sono)" +
    "( davvero| molto| solo| proprio)? (poc[oaie]|pochi|pochissim[oaie])|scarseggia(no)?|(e |sono )?(poc[oaie]|pochi|pochissim[oaie])"],
  ["out", "non (c' e|ce n' e|ce ne|ci sono|ce ne sono|ne abbiamo|abbiamo|ho|ne ho)( piu)?( (neanche|nemmeno|per niente))?|" +
    "(ce n' e|c' e) piu|(e |sono |si e |s' e |si sono )?(finit|esaurit|terminat|vuot|scadut)[oaie]( del tutto| completamente)?|" +
    "(e |sono )?andat[oaie] a male|(abbiamo|ho|hai|avete) finito|(e |sono )?(manca|mancano)|(e |sono )?a zero|niente piu"],
  ["use", "(ho |abbiamo |hai |ha |hanno )?(usat|mangiat|consumat|bevut|utilizzat|cucinat)[oaie]"],
  ["set", "(ho|abbiamo|hai) ancora|(ci sono|c' e) ancora|ne (abbiamo|ho|restano|rimangono|sono rimast[ie])|ce ne sono|" +
    "(sono )?rimast[ie]|(e )?rimast[oa]|restano|rimangono|abbiamo|ci sono|c' e|in tutto"],
];
// i luoghi non tolgono le parole (servono per "detergente bagno"), aggiungono solo l'indicazione
const PLACES_RE = [
  ["frigo", "frigo|frigorifero"],
  ["freezer", "freezer|congelatore|surgelatore|(da )?congelare|congela(lo|la|li|le)?"],
  ["dispensa", "dispensa|credenza|cantina"],
  ["casa", "(in|per|nel|nella|per il|per la|del|della|sotto il|in) (casa|bagno|ripostiglio|lavanderia|mobiletto|lavello)"],
];
// verbi scritti male: "comprto", "finte", "servno" → correggo prima di cercare le frasi
const VERBS = words("comprato comprata comprati comprate comprare finito finita finiti finite finendo esaurito esaurita " +
  "esauriti esaurite servono mancano prendere rimasto rimasta rimasti rimaste terminato terminata terminati terminate " +
  "ricordati aggiunto aggiunti preso presi");
const RX = (body) => new RegExp(`(^| )(${body})(?= |$)`, "g");
const MARKER_RX = MARKERS.map(([c, b]) => [c, RX(b)]);
const PLACE_RX = PLACES_RE.map(([p, b]) => [p, RX(b)]);

// ---------- Somiglianza tra parole ----------
// chiave "fonetica": niente doppie, niente ultima vocale (pomodoro = pomodori, mozzarela = mozzarella)
export function wkey(w) {
  let s = deacc(w).replace(/x/g, "cs").replace(/k/g, "c").replace(/[yj]/g, "i").replace(/w/g, "v").replace(/q/g, "c")
    .replace(/[^a-z0-9]/g, "").replace(/(.)\1+/g, "$1");
  if (s.length > 3) s = s.replace(/[aeiou]$/, "");
  return s;
}
// distanza di Damerau-Levenshtein (lettere scambiate = 1 errore), si ferma oltre "max"
function osa(a, b, max) {
  const la = a.length, lb = b.length;
  if (Math.abs(la - lb) > max) return max + 1;
  let p2 = null, p1 = Array.from({ length: lb + 1 }, (_, j) => j);
  for (let i = 1; i <= la; i++) {
    const cur = [i];
    let rowMin = i;
    for (let j = 1; j <= lb; j++) {
      let v = Math.min(p1[j] + 1, cur[j - 1] + 1, p1[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) v = Math.min(v, p2[j - 2] + 1);
      cur[j] = v;
      if (v < rowMin) rowMin = v;
    }
    if (rowMin > max) return max + 1;
    p2 = p1; p1 = cur;
  }
  return p1[lb];
}
// parole diverse che vogliono dire la stessa cosa
const SYN = new Map();
[
  "sacchi sacco sacchetti sacchetto buste busta",
  "spazzatura immondizia rifiuti pattumiera monnezza mondezza",
  "detersivo detergente",
  "piatti stoviglie",
  "patatine chips",
  "fazzoletti fazzolettini",
].forEach((g, i) => words(g).forEach((w) => SYN.set(wkey(w), i)));

const HEADK = new Set([...HEAD].map(wkey));
const CONN = / (al|alla|allo|ai|agli|alle|all'|con|di|d'|del|della|dello|dei|degli|delle|dell'|da|dal|dalla|per|in) /;
const PLACEK = new Set(words("frigo frigorifero freezer congelatore dispensa credenza casa bagno cucina ripostiglio lavanderia mobiletto").map(wkey));
const SOFTK = new Set([...SOFT].map(wkey));

function wsim(q, t) {
  if (q.w === t.w) return 1;
  if (q.k === t.k) return 0.96;
  const g = SYN.get(q.k);
  if (g !== undefined && g === SYN.get(t.k)) return 0.9;
  const m = Math.min(q.k.length, t.k.length), L = Math.max(q.k.length, t.k.length);
  const allow = m <= 3 ? 0 : m <= 5 ? 1 : m <= 9 ? 2 : 3;
  if (allow) {
    const d = osa(q.k, t.k, allow);
    if (d <= allow) return 0.93 - 0.55 * d / L;
  }
  if (q.k.length >= 5 && t.k.startsWith(q.k)) return 0.8;   // parola scritta a metà: "tortigl"
  if (t.k.length >= 5 && q.k.startsWith(t.k)) return 0.75;  // con un pezzo in più: "spugnette" ~ "spugne"
  return 0;
}

// ---------- Dizionario: prodotti, sinonimi e marche ----------
const tok = (w) => ({ w: deacc(w), k: wkey(w) });
const nameToks = (name) => deacc(String(name).toLowerCase()).replace(/'/g, " ").split(/[^a-z0-9]+/)
  .filter((w) => w && !STOP.has(w)).map(tok);

// "come lo scrivete = prodotto"
const ALIASES = `
scottex, scotex, carta scottex, carta assorbente, asciugatutto, rotolone = Carta da cucina
carta bagno, carta del bagno, carta del culo = Carta igienica
sacchi, sacchetti spazzatura, buste spazzatura, buste immondizia, sacchi immondizia, sacchi rifiuti, buste rifiuti = Sacchi spazzatura
fairy, svelto, nelsen, pril, detersivo per i piatti = Detersivo piatti
finish, pastiglie per lavastoviglie, tabs lavastoviglie = Pastiglie lavastoviglie
dixan, dash, ariel, omino bianco, bio presto, detersivo per la lavatrice = Detersivo lavatrice
perlana = Detersivo per lana
coccolino, lenor, vernel = Ammorbidente
ace, varechina = Candeggina
chanteclair, smac, cif = Sgrassatore
viakal = Anticalcare
mastro lindo, mastrolindo, lysoform = Detergente pavimenti
glassex, vetril = Detergente vetri
wc net, wcnet, harpic, domestos = Detergente WC
amuchina, napisan = Igienizzante
vanish = Smacchiatore
swiffer = Antipolvere
domopak, pellicola, pellicola per alimenti = Pellicola trasparente
cuki, alluminio, stagnola = Carta alluminio
carta da forno = Carta forno
tempo, kleenex, clinex = Fazzoletti
nutella = Crema di nocciole
coca, cocacola = Coca Cola
coca zero = Coca Cola Zero
estathe, the freddo = Tè freddo
the = Tè
nesquik = Cacao solubile
rio mare, riomare, tonno = Tonno in scatola
mutti, passata, sugo pronto = Passata di pomodoro
pelati = Pomodori pelati
polpa = Polpa di pomodoro
barilla, de cecco, dececco, rummo, garofalo, voiello = Pasta
lavazza, kimbo, illy, borbone, segafredo = Caffè
levissima, san benedetto, santanna, sant'anna, rocchetta, acqua liscia = Acqua naturale
ferrarelle, san pellegrino, sanpellegrino, acqua gassata = Acqua frizzante
galbani, mozzarelle = Mozzarella
parmareggio, parmigiano, parmigiano reggiano = Parmigiano Reggiano
grana = Grana Padano
olio, evo, olio evo, olio extravergine, olio extra vergine = Olio extravergine di oliva
prosciutto = Prosciutto cotto
colgate, mentadent, az, pasta del capitano = Dentifricio
gillette, lamette da barba = Rasoi
nivea = Crema corpo
lines, nuvenia = Assorbenti
tampax = Assorbenti interni
pampers = Pannolini
succo = Succo di frutta
pancarre, pan carre, pan bauletto = Pane in cassetta
bagno schiuma = Bagnoschiuma
doccia schiuma = Docciaschiuma
red bull, redbull = Energy drink
pizze = Pizza surgelata
`.trim().split("\n").flatMap((line) => {
  const [as, target] = line.split("=").map((s) => s.trim());
  return as.split(",").map((a) => [a.trim(), target]);
});

const BY_NAME = new Map(PRODUCTS.map((p) => [p.name.toLowerCase(), p]));
const BASE = [
  ...PRODUCTS.map((p) => ({ name: p.name, place: p.place, toks: nameToks(p.name), pop: POPULAR.has(p.name.toLowerCase()) })),
  ...ALIASES.filter(([, t]) => BY_NAME.has(t.toLowerCase())).map(([a, t]) => {
    const p = BY_NAME.get(t.toLowerCase());
    return { name: p.name, place: p.place, toks: nameToks(a), alias: true, pop: POPULAR.has(t.toLowerCase()) };
  }),
];
const KNOWN = new Set(BASE.flatMap((e) => e.toks.map((t) => t.w)));
function fixVerb(w) {
  if (w.length < 5 || KNOWN.has(w) || VERBS.includes(w)) return w;   // le parole dei prodotti non si toccano
  let best = w, bd = 2;
  for (const v of VERBS) {
    if (Math.abs(v.length - w.length) > 1) continue;
    const d = osa(w, v, 1);
    if (d < bd) { bd = d; best = v; }
  }
  return best;
}
export const ALIAS_TARGETS = ALIASES.map(([, t]) => t); // per i test

function indexOf(D) {
  const idx = new Map();
  for (const E of D) for (const t of E.toks) {
    let a = idx.get(t.w);
    if (!a) idx.set(t.w, (a = { t, list: [] }));
    a.list.push(E);
  }
  return idx;
}
const BASE_IDX = indexOf(BASE);
let dictFor = null, dict = { D: BASE, idx: BASE_IDX };
function buildDict(items) {
  if (dictFor === items) return dict;
  const own = new Map(items.map((i) => [String(i.nameLower || i.name || "").toLowerCase(), i]));
  const D = [
    ...items.map((i) => ({ name: i.name, place: i.place, toks: nameToks(i.name), item: i })),
    // i prodotti che avete già vengono dall'elenco vostro (con le vostre posizioni)
    ...BASE.map((e) => { const i = own.get(e.name.toLowerCase()); return i ? { ...e, name: i.name, place: i.place, item: i } : e; })
      .filter((e) => !e.item || e.alias),
  ];
  dict = { D, idx: indexOf(D) };
  dictFor = items;
  return dict;
}

// ---------- Riconoscimento ----------
function scoreSpan(Q, E, sim) {
  const T = E.toks;
  if (!T.length) return null;
  const usedQ = new Array(Q.length).fill(-1);
  let sumT = 0, minSim = 1;
  for (const t of T) {
    let best = 0, bi = -1;
    for (let i = 0; i < Q.length; i++) {
      if (usedQ[i] >= 0) continue;
      const s = sim(Q[i], t);
      if (s > best) { best = s; bi = i; }
    }
    if (bi >= 0) { usedQ[bi] = best; sumT += best; if (best < minSim) minSim = best; }
  }
  if (!sumT) return null;
  let sumQ = 0;
  for (let i = 0; i < Q.length; i++) {
    sumQ += usedQ[i] >= 0 ? usedQ[i] : HEADK.has(Q[i].k) ? 0.75 : SOFTK.has(Q[i].k) ? 0.6 : 0;
  }
  let s = 0.7 * (sumQ / Q.length) + 0.3 * (sumT / T.length);
  // una parola vera rimasta fuori ("sorbetto al limone" non è "Limoni")
  for (let i = 0; i < Q.length; i++) if (usedQ[i] < 0 && !HEADK.has(Q[i].k) && !SOFTK.has(Q[i].k)) s -= 0.12;
  if (E.item) s += 0.15; else if (E.pop) s += 0.04;
  if (E.alias) s -= 0.02;
  return { s, fuzzy: minSim < 0.96 || !!E.alias };
}

// solo i prodotti che hanno almeno una parola simile a quelle scritte
function candidates(Q, ctx) {
  const out = new Set();
  for (const q of Q) {
    let c = ctx.cand.get(q.w);
    if (!c) {
      c = [];
      for (const a of ctx.idx.values()) if (ctx.sim(q, a.t) > 0) c.push(...a.list);
      ctx.cand.set(q.w, c);
    }
    c.forEach((E) => out.add(E));
  }
  return out;
}
function bestMatch(Q, ctx) {
  const sim = ctx.sim;
  let best = null;
  for (const E of candidates(Q, ctx)) {
    const r = scoreSpan(Q, E, sim);
    if (!r) continue;
    if (!best || r.s > best.s + 1e-9 || (Math.abs(r.s - best.s) < 1e-9 && E.name.length < best.E.name.length)) best = { ...r, E };
  }
  return best;
}

const ACCEPT = 0.66, LAMBDA = 0.5;
// divide "latte uova pane" in tre prodotti, ma tiene insieme "pasta tortiglioni" e "latte di soia"
function segment(W, ctx) {
  const m = W.length;
  const best = Array(m + 1).fill(null);
  best[0] = { v: 0, parts: [], unk: 0 };
  const better = (a, b) => !b || a.v > b.v + 1e-9 || (Math.abs(a.v - b.v) < 1e-9 && (a.unk < b.unk || (a.unk === b.unk && a.parts.length < b.parts.length)));
  for (let i = 0; i < m; i++) {
    const cur = best[i];
    if (!cur) continue;
    const skip = { v: cur.v, parts: cur.parts, unk: cur.unk + (SOFTK.has(W[i].k) ? 0 : 1) };
    if (better(skip, best[i + 1])) best[i + 1] = skip;
    for (let j = i + 1; j <= Math.min(m, i + 5); j++) {
      const r = bestMatch(W.slice(i, j), ctx);
      if (!r || r.s < ACCEPT) continue;
      // "sorbetto al limone", "gelato al pistacchio": quello che segue al/di/con… è una descrizione, non un altro prodotto
      const pen = i > 0 && W[i].conn ? 0.8 : 0;
      const cand = { v: cur.v + r.s * (j - i) - LAMBDA - pen, parts: [...cur.parts, { i, j, ...r }], unk: cur.unk };
      if (better(cand, best[j])) best[j] = cand;
    }
  }
  return best[m];
}

const RE_CASA = /(detersiv|detergent|sapon|shampoo|spray|carta|sacch|spugn|scop|pile|lampad|candel|crem[ae] |dentifr|spazzol|rasoi|salviet|fazzol|pastigl|ricaric|deodor|profum|cerott|medicin|farmac|sciropp|lettiera|crocchett|cibo per|pulit|igien)/;
const RE_FRIGO = /(fresc|surgel|congel|gelat|yogurt|formagg|mozzar|ricott|latte|burro|carne|pollo|manzo|maiale|vitello|tacchino|pesce|salmon|prosciut|salam|wurstel|uov|verdur|insalat|frutt|panna|affettat)/;

// ---------- Messaggio → azioni ----------
// mode: "list" (sezione Spesa: i nomi da soli vanno in lista) o "add" (gli altri: i nomi da soli sono comprati)
export function parseMessage(text, items = [], mode = "add", tab = "") {
  const { D, idx } = buildDict(items);
  const simCache = new Map();
  const sim = (q, t) => {
    const key = q.w + "|" + t.w;
    let s = simCache.get(key);
    if (s === undefined) { s = wsim(q, t); simCache.set(key, s); }
    return s;
  };
  const ctx = { D, idx, sim, cand: new Map() };
  const baseCtx = { D: BASE, idx: BASE_IDX, sim, cand: new Map() };

  // 1) pulizia: minuscole, apostrofi, numeri attaccati ("2kg", "x6", "1,5")
  let src = String(text || "").toLowerCase().replace(/[’‘`´]/g, "'")
    .replace(/(\d),(\d)/g, "$1.$2").replace(/(\d)\/(\d)/g, (m, a, b) => String(+a / +b))
    .replace(/(\d)([a-zà-ÿ])/g, "$1 $2").replace(/([a-zà-ÿ])(\d)/g, "$1 $2")
    .replace(/([a-zà-ÿ]')(?=[a-zà-ÿ])/g, "$1 ")          // l'olio → l' olio
    .replace(/[.!?\n]+(?!\d)/g, " | ").replace(/([,;:+&/()"])/g, " $1 ");

  // 2) parole (con e senza accenti) e frasi-azione
  const orig = src.split(/\s+/).filter(Boolean).filter((t) => !/^["()]$/.test(t));
  const plain = orig.map((t) => fixVerb(deacc(t)));
  let joined = " " + plain.join(" ") + " ";
  joined = joined.trim();
  for (const [code, rx] of MARKER_RX) {
    joined = joined.replace(rx, (m, pre, body) => `${pre}§${code}${words(body).length}§`);
  }
  for (const [p, rx] of PLACE_RX) {
    joined = joined.replace(rx, (m, pre, body) => `${pre}${body} §p${p}0§`);
  }
  const toks = [];
  let oi = 0;
  for (const t of words(joined)) {
    const mm = t.match(/^§([a-z]+)(\d+)§$/);
    if (mm) {
      const code = mm[1], n = +mm[2];
      if (code.startsWith("p")) toks.push({ type: "M", dim: "place", val: code.slice(1) });
      else if (code === "lst" || code === "unl") toks.push({ type: "M", dim: "list", val: code === "lst" ? "on" : "off" });
      else toks.push({ type: "M", dim: "inv", val: code });
      oi += n;
    } else {
      toks.push({ type: "W", w: t, surf: orig[oi] || t });
      oi++;
    }
  }

  // 3) frasi (clause) → pezzi separati da virgole (chunk) → gruppi di parole (un prodotto, con quantità)
  const groups = [], markers = [];
  let clause = 0, chunk = 0, cur = null, prevW = "";
  const flush = () => { if (cur && cur.words.length) groups.push(cur); cur = null; };
  const start = (i) => (cur = { clause, chunk, a: i, b: i, words: [], n: null, unit: "", kind: "", f: 1, pre: "" });
  toks.forEach((t, i) => {
    if (t.type === "X") return;
    if (t.type === "M") { flush(); markers.push({ ...t, i, clause, chunk }); prevW = ""; return; }
    const w = t.w;
    if (w === "|" || BREAK.has(w)) { flush(); clause++; chunk++; prevW = ""; return; }
    if (SEP.has(w)) { flush(); if (/^[,;:]$/.test(w)) chunk++; prevW = ""; return; }
    const numv = /^\d+(\.\d+)?$/.test(w) ? parseFloat(w) : NUMW[w];
    const next = toks[i + 1];
    if (numv !== undefined) {
      if (cur && cur.words.length) {
        // numero dopo il nome ("uova 6"): vale per quel prodotto se poi la frase finisce
        const after = next && next.type === "W" && UNITS[next.w] ? toks[i + 2] : next;
        const ends = !after || after.type === "M" || SEP.has(after.w) || after.w === "|" || BREAK.has(after.w);
        if (cur.n === null && ends && /^\d/.test(w)) {
          cur.n = numv;
          if (next && next.type === "W" && UNITS[next.w]) { Object.assign(cur, UNITS[next.w]); toks[i + 1] = { type: "X" }; }
          cur.b = i;
          prevW = w;
          return;
        }
        flush();
      }
      if (cur && !cur.words.length && cur.n !== null) {
        if (prevW === "da" || MULT[prevW]) cur.n *= numv;    // "confezione da 6"
        else if (cur.unit) { flush(); start(i); cur.n = numv; }
        else cur.n = numv;
      } else { if (!cur) start(i); cur.n = numv; }
      cur.b = i; prevW = w; return;
    }
    if (MULT[w]) { if (!cur) start(i); cur.n = (cur.n ?? 1) * MULT[w]; cur.b = i; prevW = w; return; }
    const U = UNITS[w];
    if (U && (!cur || !cur.words.length) && ((cur && cur.n !== null) || (next && next.type === "W" && (next.w === "di" || next.w === "d'")))) {
      if (!cur) start(i);
      Object.assign(cur, U);
      cur.b = i; prevW = w; return;
    }
    const bare = w.replace(/'$/, "");
    if (FILLER.has(bare) || FILLER.has(w) || !/[a-z0-9]/.test(bare)) {
      // preposizioni tra due parole dello stesso prodotto: le tengo per il nome ("Sorbetto al limone")
      if (cur && cur.words.length) cur.pre = STOP.has(bare) ? (cur.pre ? cur.pre + " " : "") + t.surf : "";
      prevW = bare; return;
    }
    if (!cur) start(i);
    const pre = cur.words.length ? cur.pre : "";
    cur.words.push({ ...tok(bare), surf: t.surf.replace(/'$/, ""), i, pre, conn: CONN.test(" " + deacc(pre) + " ") });
    cur.pre = "";
    cur.b = i; prevW = bare;
  });
  flush();

  // 4) a ogni prodotto la sua azione:
  const clauseHas = new Map();
  markers.forEach((m) => clauseHas.set(m.clause, true));
  //  - vale la frase-azione che lo precede ("ho comprato il latte e le uova"), finché non ne arriva un'altra;
  //  - oppure quella subito dopo, se non ha prodotti suoi dopo ("il latte e le uova sono finiti")
  function pickMarker(g, dim) {
    if (!clauseHas.get(g.clause)) {
      // frase senza azioni ("Ho comprato il latte. E le uova."): vale quella della frase prima
      const prev = markers.filter((m) => m.dim === dim && m.clause < g.clause);
      return prev.length ? prev[prev.length - 1].val : null;
    }
    const cls = dim === "place" ? "place" : "act";
    const P = prevM(g, cls);
    if (bindsFwd(g, cls)) {
      const N = nextM(g, cls);
      if (N.dim === dim) return N.val;
      // «è finito il latte, mettilo in lista»: vale anche quella prima, se è proprio sua
      const between = P && groups.some((o) => o !== g && o.clause === g.clause && o.a > P.i && o.b < g.a);
      return P && P.dim === dim && !between ? P.val : null;
    }
    return P && P.dim === dim ? P.val : null;
  }
  // i luoghi si escludono tra loro; azioni e lista si interrompono a vicenda
  function blk(m, g, cls) { return m.clause === g.clause && (cls === "place" ? m.dim === "place" : m.dim !== "place"); }
  function nextM(g, cls) { return markers.find((m) => blk(m, g, cls) && m.i > g.b); }
  function prevM(g, cls) { return markers.filter((m) => blk(m, g, cls) && m.i < g.a).pop(); }
  // il prodotto prende la frase-azione che viene subito dopo? ("il latte è finito")
  const fwdMemo = new Map();
  function bindsFwd(g, cls) {
    const key = groups.indexOf(g) + cls;
    if (fwdMemo.has(key)) return fwdMemo.get(key);
    const N = nextM(g, cls);
    let r = false;
    if (N) {
      const after = markers.find((m) => blk(m, g, cls) && m.i > N.i);
      // se dopo quella frase ci sono prodotti che restano suoi, allora vale per loro e non per questo
      const own = groups.some((o) => o.clause === g.clause && o.a > N.i && (!after || o.b < after.i) && !bindsFwd(o, cls));
      const between = groups.some((o) => o !== g && o.clause === g.clause && o.a > g.b && o.b < N.i);
      r = !own && (!between || !prevM(g, cls));
    }
    fwdMemo.set(key, r);
    return r;
  }

  // 5) riconosci i prodotti di ogni gruppo
  const rows = [];
  groups.forEach((g) => {
    const W = g.words;
    const content = W.filter((w) => !SOFTK.has(w.k));
    if (!content.length) return;
    const inv = pickMarker(g, "inv"), list = pickMarker(g, "list"), place = pickMarker(g, "place");
    const base = {
      inv: inv || (!list ? (mode === "list" ? null : "add") : null),
      list: list || (!inv && mode === "list" ? "on" : null),
      place,
    };
    const seg = segment(W, ctx);
    const covered = seg ? seg.parts.reduce((a, p) => a + W.slice(p.i, p.j).filter((w) => !SOFTK.has(w.k)).length, 0) : 0;
    if (seg && seg.parts.length && covered / content.length >= 0.6) {
      seg.parts.forEach((p, k) => {
        const surf = W.slice(p.i, p.j).filter((w) => !PLACEK.has(w.k)).map((w) => w.surf).join(" ");
        rows.push({
          ...base, surf, name: p.E.name, item: p.E.item || null, prodPlace: p.E.place,
          fuzzy: p.fuzzy, custom: false,
          n: k === 0 && g.n !== null ? g.n * (g.f || 1) : 1, hasN: k === 0 && g.n !== null,
          unit: k === 0 ? g.unit : "", kind: k === 0 ? g.kind : "",
        });
      });
    } else {
      // prodotto che non conosco: lo creo come l'avete scritto, e indovino dove va
      const named = W.filter((w) => !PLACEK.has(w.k));
      const surf = named.map((w, k) => (k && w.pre ? w.pre.replace(/' /g, "'") + (/'$/.test(w.pre) ? "" : " ") : "") + w.surf).join(" ").replace(/' /g, "'");
      // il posto lo decide la prima parola ("sorbetto al limone" va dove va il sorbetto)
      const head = bestMatch([content[0]], baseCtx);
      const hint = head && head.s >= ACCEPT ? head : bestMatch(content, baseCtx);
      const d = deacc(surf);
      const guess = /surgelat|congelat|gelato/.test(d) ? "freezer" : hint && hint.s >= 0.45 ? hint.E.place
        : RE_CASA.test(d + " ") ? "casa" : RE_FRIGO.test(d) ? "frigo"
        : ["frigo", "freezer", "dispensa", "casa"].includes(tab) ? tab : "dispensa";
      rows.push({
        ...base, surf, name: surf.charAt(0).toUpperCase() + surf.slice(1), item: null, prodPlace: guess,
        fuzzy: false, custom: true,
        n: g.n !== null ? g.n * (g.f || 1) : 1, hasN: g.n !== null, unit: g.unit, kind: g.kind,
      });
    }
  });
  return rows;
}
