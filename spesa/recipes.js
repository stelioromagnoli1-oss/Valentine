// Ricette per i "Suggerimenti". Dosi per 2 persone.
//
// Formato di ogni ricetta (separate da una riga vuota):
//   Nome | categoria | minuti | emoji | momento (p = pranzo, c = cena, pc = entrambi, vuoto = altro) | etichette
//   etichette (facoltative, separate da spazio): af = friggitrice ad aria, tt = virale sui social
//   Ingrediente=quantità unità; Altro ingrediente=q.b.; ...
//   - passaggio 1
//   - passaggio 2
// Un ingrediente può avere alternative separate da "|" (es. "Penne|Rigatoni=180 g"):
// si mostra la prima, ma vale come "ce l'ho" anche se avete una delle altre.

export const TAGS = {
  af: { name: "Friggitrice ad aria", emoji: "🌀" },
  tt: { name: "Virale sui social", emoji: "📱" },
};

export const CATEGORIES = [
  { id: "colazione", h: 42, name: "Colazione", emoji: "☀️" },
  { id: "primi", h: 18, name: "Primi", emoji: "🍝" },
  { id: "carne", h: 2, name: "Secondi di carne", emoji: "🥩" },
  { id: "pesce", h: 205, name: "Secondi di pesce", emoji: "🐟" },
  { id: "veg", h: 50, name: "Uova e vegetariani", emoji: "🥚" },
  { id: "insalate", h: 105, name: "Insalate e piatti freddi", emoji: "🥗" },
  { id: "zuppe", h: 28, name: "Zuppe e minestre", emoji: "🍲" },
  { id: "contorni", h: 135, name: "Contorni", emoji: "🥦" },
  { id: "pizza", h: 12, name: "Pizza, panini e torte salate", emoji: "🍕" },
  { id: "salati", h: 34, name: "Snack salati e aperitivo", emoji: "🥨" },
  { id: "snackdolci", h: 290, name: "Snack dolci e merende", emoji: "🍪" },
  { id: "dolci", h: 330, name: "Dolci", emoji: "🍰" },
];

const RAW = `
Pancake soffici | colazione | 20 | 🥞 |
Farina 00=120 g; Latte=150 ml; Uova=1 pz; Zucchero=15 g; Lievito per dolci=4 g; Burro=10 g; Miele|Sciroppo d'acero=q.b.
- Sbatti uovo, zucchero e latte, poi aggiungi farina e lievito setacciati fino a una pastella liscia.
- Scalda una padella antiaderente con un velo di burro.
- Versa un mestolino di pastella e cuoci finché compaiono bollicine, poi gira e cuoci un minuto.
- Servi con miele o sciroppo d'acero.

Porridge d'avena con banana | colazione | 10 | 🥣 |
Fiocchi d'avena=80 g; Latte=300 ml; Banane=1 pz; Miele=2 cucchiaini; Cannella=q.b.
- Metti avena e latte in un pentolino e cuoci a fuoco basso 5 minuti mescolando.
- Quando è cremoso versa nelle ciotole.
- Aggiungi banana a rondelle, miele e un pizzico di cannella.

Yogurt greco, granola e frutti di bosco | colazione | 5 | 🫐 |
Yogurt greco=300 g; Granola|Muesli=60 g; Frutti di bosco|Mirtilli|Fragole=120 g; Miele=2 cucchiaini
- Dividi lo yogurt in due ciotole.
- Aggiungi granola e frutti di bosco.
- Completa con un filo di miele.

Uova strapazzate e toast | colazione | 10 | 🍳 |
Uova=4 pz; Pane in cassetta|Pancarrè=4 fette; Burro=15 g; Latte=2 cucchiai; Sale=q.b.; Pepe=q.b.
- Sbatti le uova con latte, sale e pepe.
- Sciogli il burro in padella a fuoco basso e versa le uova.
- Mescola piano con una spatola finché sono cremose e togli subito dal fuoco.
- Servi con il pane tostato.

Avocado toast con uovo | colazione | 15 | 🥑 |
Pane integrale|Pane=4 fette; Avocado=1 pz; Uova=2 pz; Limoni=1/2 pz; Sale=q.b.; Pepe=q.b.; Peperoncino=q.b.
- Tosta il pane.
- Schiaccia l'avocado con limone, sale e pepe.
- Cuoci le uova all'occhio di bue o in camicia.
- Spalma l'avocado sul pane, appoggia l'uovo e un pizzico di peperoncino.

French toast | colazione | 15 | 🍞 |
Pane in cassetta|Pancarrè|Pane=4 fette; Uova=2 pz; Latte=100 ml; Zucchero=1 cucchiaio; Cannella=q.b.; Burro=15 g; Miele|Sciroppo d'acero=q.b.
- Sbatti uova, latte, zucchero e cannella.
- Bagna le fette di pane da entrambi i lati.
- Dora in padella con il burro 2 minuti per lato.
- Servi con miele o sciroppo.

Smoothie banana e fragole | colazione | 5 | 🍓 |
Banane=1 pz; Fragole=150 g; Yogurt bianco|Yogurt=125 g; Latte=200 ml; Miele=1 cucchiaino
- Lava le fragole e taglia la banana a pezzi.
- Frulla tutto con yogurt, latte e miele.
- Servi subito, anche con qualche cubetto di ghiaccio.

Crêpes con crema di nocciole | colazione | 25 | 🥞 |
Farina 00=100 g; Latte=250 ml; Uova=2 pz; Burro=10 g; Crema di nocciole=4 cucchiai
- Sbatti uova e latte, aggiungi la farina e lascia riposare 10 minuti.
- Ungi una padella con poco burro e versa un mestolino, ruotando per stenderlo sottile.
- Cuoci un minuto per lato.
- Farcisci con la crema di nocciole e piega a ventaglio.

Spaghetti alla carbonara | primi | 20 | 🍝 | pc
Spaghetti=180 g; Guanciale|Pancetta=100 g; Uova=3 pz; Pecorino romano|Pecorino=50 g; Pepe nero|Pepe=q.b.; Sale=q.b.
- Taglia il guanciale a listarelle e rosolalo senza olio finché è croccante.
- Sbatti 2 tuorli e 1 uovo intero con il pecorino e tanto pepe.
- Cuoci gli spaghetti in acqua salata, scolali al dente e versali nella padella col guanciale a fuoco spento.
- Aggiungi le uova e un po' d'acqua di cottura, mescola veloce fino a una crema.

Spaghetti aglio, olio e peperoncino | primi | 15 | 🌶️ | pc
Spaghetti=180 g; Aglio=2 spicchi; Olio extravergine di oliva=4 cucchiai; Peperoncino=1 pz; Prezzemolo=q.b.; Sale=q.b.
- Cuoci gli spaghetti in acqua salata.
- In padella scalda l'olio con l'aglio a fettine e il peperoncino senza bruciarli.
- Scola al dente e salta in padella con un mestolo d'acqua di cottura.
- Completa con prezzemolo tritato.

Pasta al pomodoro e basilico | primi | 25 | 🍅 | pc
Spaghetti|Penne=180 g; Passata di pomodoro|Pomodori pelati=400 g; Aglio=1 spicchio; Basilico=q.b.; Olio extravergine di oliva=3 cucchiai; Parmigiano Reggiano|Grana Padano=q.b.; Sale=q.b.
- Soffriggi l'aglio nell'olio, aggiungi la passata e un pizzico di sale.
- Cuoci il sugo 15 minuti a fuoco basso.
- Cuoci la pasta, scolala al dente e mescolala al sugo.
- Aggiungi basilico fresco e parmigiano.

Bucatini all'amatriciana | primi | 30 | 🍝 | pc
Bucatini|Spaghetti=180 g; Guanciale=100 g; Pomodori pelati=300 g; Pecorino romano|Pecorino=40 g; Vino bianco=2 cucchiai; Peperoncino=q.b.; Sale=q.b.
- Rosola il guanciale a listarelle in padella senza olio.
- Sfuma con il vino, aggiungi i pelati schiacciati e il peperoncino, cuoci 15 minuti.
- Cuoci i bucatini al dente.
- Salta la pasta nel sugo e completa con il pecorino.

Rigatoni alla gricia | primi | 20 | 🧀 | pc
Rigatoni|Mezze maniche=180 g; Guanciale=120 g; Pecorino romano|Pecorino=60 g; Pepe nero|Pepe=q.b.; Sale=q.b.
- Rosola il guanciale finché rilascia il grasso ed è dorato.
- Cuoci i rigatoni al dente.
- Saltali con il guanciale e un mestolo d'acqua di cottura.
- Aggiungi pecorino e pepe e mescola fino a una crema.

Spaghetti cacio e pepe | primi | 15 | 🧀 | pc
Spaghetti|Tonnarelli=180 g; Pecorino romano|Pecorino=80 g; Pepe nero|Pepe=q.b.; Sale=q.b.
- Tosta il pepe macinato in padella e aggiungi un mestolo d'acqua di cottura.
- Lavora il pecorino con poca acqua tiepida fino a una crema.
- Scola la pasta al dente nella padella, togli dal fuoco e aggiungi la crema di pecorino.
- Mescola energicamente finché è cremosa.

Penne all'arrabbiata | primi | 25 | 🌶️ | pc
Penne=180 g; Pomodori pelati|Passata di pomodoro=400 g; Aglio=2 spicchi; Peperoncino=1 pz; Prezzemolo=q.b.; Olio extravergine di oliva=3 cucchiai; Sale=q.b.
- Soffriggi aglio e peperoncino nell'olio.
- Aggiungi i pelati, sala e cuoci 15 minuti.
- Cuoci le penne al dente e saltale nel sugo.
- Completa con prezzemolo.

Tagliatelle al ragù | primi | 90 | 🍝 | pc
Tagliatelle=200 g; Carne macinata|Macinato misto=200 g; Passata di pomodoro=300 g; Carote=1 pz; Sedano=1 pz; Cipolle=1/2 pz; Vino rosso=50 ml; Olio extravergine di oliva=2 cucchiai; Parmigiano Reggiano=q.b.; Sale=q.b.
- Trita carota, sedano e cipolla e soffriggili nell'olio.
- Aggiungi la carne e rosolala bene, poi sfuma con il vino.
- Unisci la passata, sala e cuoci a fuoco basso almeno un'ora.
- Cuoci le tagliatelle e condiscile con il ragù e parmigiano.

Lasagne alla bolognese | primi | 90 | 🍝 | pc
Lasagne=150 g; Carne macinata|Macinato misto=250 g; Passata di pomodoro=350 g; Besciamella=250 ml; Parmigiano Reggiano=50 g; Cipolle=1/2 pz; Carote=1 pz; Sedano=1 pz; Olio extravergine di oliva=2 cucchiai
- Prepara il ragù: soffritto, carne rosolata, passata, 40 minuti di cottura.
- In una teglia alterna sfoglia, ragù, besciamella e parmigiano.
- Finisci con besciamella e parmigiano.
- Cuoci in forno a 180° per 30-35 minuti.

Trofie al pesto con patate e fagiolini | primi | 25 | 🌿 | pc
Trofie|Linguine=180 g; Pesto alla genovese|Pesto=80 g; Patate=1 pz; Fagiolini=100 g; Parmigiano Reggiano=q.b.; Sale=q.b.
- Taglia la patata a cubetti e spunta i fagiolini.
- Cuocili nell'acqua salata insieme alla pasta.
- Scola tutto e condisci con il pesto e un goccio d'acqua di cottura.
- Aggiungi parmigiano.

Pasta con zucchine | primi | 20 | 🥒 | pc
Penne|Fusilli|Mezze maniche=180 g; Zucchine=2 pz; Aglio=1 spicchio; Parmigiano Reggiano|Grana Padano=30 g; Basilico=q.b.; Olio extravergine di oliva=3 cucchiai; Sale=q.b.
- Taglia le zucchine a rondelle sottili.
- Rosolale in padella con olio e aglio finché sono morbide e dorate.
- Cuoci la pasta al dente e saltala con le zucchine e un po' d'acqua di cottura.
- Completa con parmigiano e basilico.

Pasta alla Norma | primi | 40 | 🍆 | pc
Rigatoni|Penne=180 g; Melanzane=1 pz; Pomodori pelati|Passata di pomodoro=400 g; Ricotta salata=40 g; Aglio=1 spicchio; Basilico=q.b.; Olio extravergine di oliva=5 cucchiai; Sale=q.b.
- Taglia la melanzana a cubetti e friggila o rosolala in abbondante olio.
- Prepara un sugo con aglio, pelati e basilico, 15 minuti.
- Cuoci la pasta e mescolala con sugo e melanzane.
- Grattugia sopra la ricotta salata.

Spaghetti alle vongole | primi | 30 | 🦪 | pc
Spaghetti|Linguine=180 g; Vongole=500 g; Aglio=2 spicchi; Vino bianco=50 ml; Prezzemolo=q.b.; Peperoncino=q.b.; Olio extravergine di oliva=3 cucchiai
- Lascia le vongole in acqua salata un'ora per far uscire la sabbia.
- In padella scalda olio, aglio e peperoncino, aggiungi le vongole e il vino, copri finché si aprono.
- Cuoci gli spaghetti molto al dente e finisci la cottura nel sughetto delle vongole.
- Completa con prezzemolo.

Pasta al tonno | primi | 20 | 🐟 | pc
Penne|Fusilli=180 g; Tonno in scatola|Tonno=160 g; Passata di pomodoro=250 g; Aglio=1 spicchio; Capperi=1 cucchiaio; Prezzemolo=q.b.; Olio extravergine di oliva=2 cucchiai
- Soffriggi l'aglio, aggiungi la passata e cuoci 10 minuti.
- Unisci tonno sgocciolato e capperi.
- Cuoci la pasta e saltala nel sugo.
- Completa con prezzemolo.

Risotto alla milanese | primi | 30 | 🍚 | pc
Riso Carnaroli|Riso Arborio|Riso=160 g; Zafferano=1 bustina; Brodo|Dado|Brodo granulare=800 ml; Cipolle=1/2 pz; Burro=30 g; Parmigiano Reggiano=40 g; Vino bianco=50 ml
- Soffriggi la cipolla tritata con metà burro, tosta il riso e sfuma con il vino.
- Aggiungi il brodo caldo un mestolo alla volta mescolando.
- A metà cottura unisci lo zafferano sciolto in poco brodo.
- A fuoco spento manteca con il burro rimasto e il parmigiano.

Risotto ai funghi | primi | 35 | 🍄 | pc
Riso Carnaroli|Riso Arborio|Riso=160 g; Funghi champignon|Funghi=250 g; Brodo|Dado|Brodo granulare=800 ml; Cipolle=1/2 pz; Burro=20 g; Parmigiano Reggiano=40 g; Vino bianco=50 ml; Prezzemolo=q.b.
- Trifola i funghi in padella con olio e aglio.
- Soffriggi la cipolla nel burro, tosta il riso, sfuma col vino.
- Cuoci aggiungendo brodo poco alla volta; a metà unisci i funghi.
- Manteca con burro e parmigiano e completa con prezzemolo.

Risotto alla zucca | primi | 35 | 🎃 | pc
Riso Carnaroli|Riso Arborio|Riso=160 g; Zucca=300 g; Brodo|Dado|Brodo granulare=800 ml; Cipolle=1/2 pz; Burro=20 g; Parmigiano Reggiano=40 g
- Rosola la cipolla, aggiungi la zucca a cubetti e falla ammorbidire.
- Unisci il riso, tostalo e cuoci con il brodo caldo poco alla volta.
- Schiaccia un po' di zucca per renderlo cremoso.
- Manteca con burro e parmigiano.

Risotto agli asparagi | primi | 35 | 🌱 | pc
Riso Carnaroli|Riso Arborio|Riso=160 g; Asparagi=250 g; Brodo|Dado|Brodo granulare=800 ml; Cipolle=1/2 pz; Burro=20 g; Parmigiano Reggiano=40 g; Vino bianco=50 ml
- Taglia gli asparagi a rondelle tenendo da parte le punte.
- Soffriggi la cipolla, aggiungi gli asparagi e il riso, sfuma col vino.
- Cuoci con il brodo; negli ultimi 5 minuti unisci le punte.
- Manteca con burro e parmigiano.

Gnocchi alla sorrentina | primi | 30 | 🍅 | pc
Gnocchi di patate|Gnocchi=500 g; Passata di pomodoro=300 g; Mozzarella|Mozzarella per pizza=125 g; Parmigiano Reggiano=30 g; Basilico=q.b.; Aglio=1 spicchio; Olio extravergine di oliva=2 cucchiai
- Prepara un sugo con olio, aglio e passata, 10 minuti.
- Cuoci gli gnocchi e scolali quando salgono a galla.
- Mescolali al sugo, mettili in una pirofila con mozzarella a cubetti e parmigiano.
- Gratina in forno a 200° per 10 minuti e aggiungi basilico.

Spaghetti alla puttanesca | primi | 25 | 🫒 | pc
Spaghetti=180 g; Pomodori pelati=400 g; Olive nere=50 g; Capperi=1 cucchiaio; Acciughe sott'olio|Alici=3 pz; Aglio=1 spicchio; Peperoncino=q.b.; Prezzemolo=q.b.; Olio extravergine di oliva=3 cucchiai
- Soffriggi aglio, peperoncino e acciughe finché si sciolgono.
- Aggiungi pelati, olive e capperi e cuoci 10 minuti.
- Cuoci gli spaghetti al dente e saltali nel sugo.
- Completa con prezzemolo.

Orecchiette con cime di rapa | primi | 30 | 🥬 | pc
Orecchiette=180 g; Cime di rapa=500 g; Aglio=1 spicchio; Acciughe sott'olio=2 pz; Peperoncino=q.b.; Pangrattato=2 cucchiai; Olio extravergine di oliva=4 cucchiai; Sale=q.b.
- Pulisci le cime di rapa tenendo le parti tenere.
- Cuocile nell'acqua salata insieme alle orecchiette.
- In padella sciogli acciughe, aglio e peperoncino nell'olio; tosta a parte il pangrattato.
- Salta pasta e cime nel condimento e cospargi di pangrattato.

Farfalle al salmone | primi | 20 | 🍣 | pc
Farfalle|Penne=180 g; Salmone affumicato=100 g; Panna da cucina=100 ml; Erba cipollina=q.b.; Burro=10 g; Pepe=q.b.
- Sciogli il burro, aggiungi il salmone a striscioline e scaldalo un minuto.
- Unisci la panna e fai addensare.
- Cuoci le farfalle e saltale nel condimento.
- Completa con erba cipollina e pepe.

Tortellini panna e prosciutto | primi | 15 | 🥟 | pc
Tortellini=250 g; Prosciutto cotto=80 g; Panna da cucina=150 ml; Parmigiano Reggiano=30 g; Burro=10 g
- Rosola il prosciutto a dadini nel burro.
- Aggiungi la panna e scalda.
- Cuoci i tortellini, scolali e uniscili al condimento.
- Completa con parmigiano.

Farfalle piselli e prosciutto | primi | 20 | 🫛 | pc
Farfalle|Mezze maniche=180 g; Piselli surgelati|Piselli in scatola=150 g; Prosciutto cotto=80 g; Cipolle=1/2 pz; Panna da cucina=50 ml; Parmigiano Reggiano=q.b.; Olio extravergine di oliva=2 cucchiai
- Soffriggi la cipolla, aggiungi i piselli e un goccio d'acqua, cuoci 10 minuti.
- Unisci il prosciutto a dadini e la panna.
- Cuoci la pasta e saltala nel condimento.
- Completa con parmigiano.

Spaghetti al limone | primi | 15 | 🍋 | pc
Spaghetti=180 g; Limoni=1 pz; Burro=30 g; Parmigiano Reggiano=40 g; Pepe=q.b.; Sale=q.b.
- Grattugia la scorza del limone e spremi metà succo.
- Sciogli il burro in padella con scorza e succo.
- Scola gli spaghetti al dente nella padella con un mestolo d'acqua di cottura.
- Manteca con parmigiano e pepe.

Pasta e patate con la provola | primi | 40 | 🥔 | pc
Ditalini|Pasta mista|Pasta=150 g; Patate=2 pz; Cipolle=1/2 pz; Carote=1 pz; Sedano=1 pz; Provola|Scamorza=80 g; Parmigiano Reggiano=30 g; Pomodorini=4 pz; Olio extravergine di oliva=3 cucchiai
- Soffriggi cipolla, carota e sedano tritati, aggiungi pomodorini e patate a cubetti.
- Copri d'acqua calda e cuoci 15 minuti.
- Aggiungi la pasta e cuocila nel brodo, aggiungendo acqua se serve.
- A fuoco spento unisci provola a cubetti e parmigiano.

Cannelloni ricotta e spinaci | primi | 50 | 🥬 | pc
Cannelloni=8 pz; Ricotta=250 g; Spinaci surgelati|Spinaci=300 g; Besciamella=250 ml; Parmigiano Reggiano=50 g; Noce moscata=q.b.; Sale=q.b.
- Cuoci gli spinaci, strizzali e tritali.
- Mescolali con ricotta, metà parmigiano, sale e noce moscata.
- Riempi i cannelloni e mettili in una teglia con un velo di besciamella.
- Copri con besciamella e parmigiano e inforna a 180° per 30 minuti.

Pasta al forno | primi | 50 | 🍝 | pc
Rigatoni|Penne|Maccheroni=200 g; Carne macinata=150 g; Passata di pomodoro=300 g; Mozzarella=125 g; Parmigiano Reggiano=40 g; Besciamella=150 ml; Olio extravergine di oliva=2 cucchiai
- Prepara un ragù veloce con carne e passata, 20 minuti.
- Cuoci la pasta molto al dente.
- Mescola pasta, ragù, besciamella e mozzarella a cubetti.
- Metti in teglia, copri di parmigiano e inforna a 200° per 20 minuti.

Fusilli broccoli e salsiccia | primi | 30 | 🥦 | pc
Fusilli|Orecchiette=180 g; Broccoli=300 g; Salsiccia=150 g; Aglio=1 spicchio; Peperoncino=q.b.; Pecorino=30 g; Olio extravergine di oliva=3 cucchiai
- Cuoci le cimette di broccoli nell'acqua della pasta per 5 minuti, poi butta la pasta.
- Rosola la salsiccia sbriciolata con olio, aglio e peperoncino.
- Scola pasta e broccoli e saltali con la salsiccia.
- Completa con pecorino.

Penne ai quattro formaggi | primi | 20 | 🧀 | pc
Penne=180 g; Gorgonzola=50 g; Fontina=50 g; Emmental=40 g; Parmigiano Reggiano=30 g; Latte=80 ml; Burro=10 g
- In un pentolino sciogli burro, latte e i formaggi a pezzetti a fuoco basso.
- Mescola fino a una crema liscia.
- Cuoci le penne al dente.
- Condiscile con la crema e il parmigiano.

Linguine ai gamberi | primi | 25 | 🦐 | pc
Linguine|Spaghetti=180 g; Gamberi|Mazzancolle=250 g; Pomodorini=10 pz; Aglio=1 spicchio; Vino bianco=50 ml; Prezzemolo=q.b.; Peperoncino=q.b.; Olio extravergine di oliva=3 cucchiai
- Sguscia i gamberi.
- Soffriggi aglio e peperoncino, aggiungi i pomodorini tagliati e cuoci 5 minuti.
- Unisci i gamberi e il vino e cuoci 2-3 minuti.
- Salta le linguine al dente nel sugo e completa con prezzemolo.

Spaghetti alla Nerano | primi | 30 | 🥒 | pc
Spaghetti=180 g; Zucchine=3 pz; Provolone=60 g; Basilico=q.b.; Aglio=1 spicchio; Olio di semi|Olio extravergine di oliva=200 ml; Sale=q.b.
- Friggi le zucchine a rondelle sottili e scolale su carta.
- Mettile in padella con aglio e un mestolo d'acqua di cottura, schiacciandone un po'.
- Scola gli spaghetti al dente e saltali con le zucchine.
- A fuoco spento manteca con provolone e basilico.

Pollo al limone | carne | 25 | 🍋 | pc
Petto di pollo|Fettine di pollo=350 g; Limoni=1 pz; Farina 00=2 cucchiai; Burro=20 g; Prezzemolo=q.b.; Sale=q.b.; Pepe=q.b.
- Infarina le fette di pollo.
- Rosolale nel burro 3 minuti per lato.
- Aggiungi il succo del limone e un goccio d'acqua e fai addensare.
- Completa con prezzemolo, sale e pepe.

Scaloppine ai funghi | carne | 25 | 🍄 | pc
Fettine di vitello|Scaloppine=300 g; Funghi champignon|Funghi=200 g; Farina 00=2 cucchiai; Burro=20 g; Vino bianco=50 ml; Prezzemolo=q.b.; Sale=q.b.
- Trifola i funghi in padella con poco olio.
- Infarina la carne e rosolala nel burro.
- Sfuma con il vino, aggiungi i funghi e cuoci 5 minuti.
- Completa con prezzemolo.

Cotolette alla milanese | carne | 25 | 🍗 | pc
Fettine di vitello|Cotolette|Petto di pollo=300 g; Uova=2 pz; Pangrattato=100 g; Burro=50 g; Limoni=1/2 pz; Sale=q.b.
- Batti le fettine, passale nell'uovo sbattuto e poi nel pangrattato.
- Friggile nel burro chiarificato o nell'olio finché sono dorate.
- Asciugale su carta e sala.
- Servi con spicchi di limone.

Polpette al sugo | carne | 45 | 🍝 | pc
Carne macinata|Macinato misto=300 g; Uova=1 pz; Pangrattato=40 g; Parmigiano Reggiano=30 g; Passata di pomodoro=400 g; Aglio=1 spicchio; Prezzemolo=q.b.; Basilico=q.b.; Olio extravergine di oliva=2 cucchiai
- Impasta carne, uovo, pangrattato, parmigiano, prezzemolo e sale.
- Forma le polpette.
- Prepara il sugo con olio, aglio e passata.
- Cuoci le polpette nel sugo coperte per 25 minuti.

Hamburger con patate al forno | carne | 40 | 🍔 | pc
Hamburger|Hamburger di manzo=2 pz; Panini per hamburger=2 pz; Insalata|Lattuga=q.b.; Pomodori=1 pz; Sottilette=2 pz; Patate=3 pz; Ketchup=q.b.; Olio extravergine di oliva=2 cucchiai
- Taglia le patate a spicchi, condiscile con olio e sale e cuocile in forno a 200° per 30 minuti.
- Cuoci gli hamburger in padella o griglia 4 minuti per lato, l'ultimo minuto con la sottiletta sopra.
- Scalda i panini.
- Componi con insalata, pomodoro, hamburger e salse.

Pollo al forno con patate | carne | 60 | 🍗 | pc
Cosce di pollo|Sovracosce di pollo|Pollo=4 pz; Patate=4 pz; Rosmarino=q.b.; Aglio=2 spicchi; Olio extravergine di oliva=4 cucchiai; Sale=q.b.; Pepe=q.b.
- Metti pollo e patate a spicchi in una teglia.
- Condisci con olio, aglio, rosmarino, sale e pepe.
- Cuoci a 200° per 50 minuti girando a metà.
- Gli ultimi 5 minuti usa il grill per la pelle croccante.

Saltimbocca alla romana | carne | 20 | 🥩 | pc
Fettine di vitello|Scaloppine=300 g; Prosciutto crudo=6 fette; Salvia=6 foglie; Burro=30 g; Vino bianco=50 ml; Farina 00=q.b.
- Su ogni fettina metti una fetta di prosciutto e una foglia di salvia fermandole con uno stecchino.
- Infarina leggermente il lato della carne.
- Rosola nel burro 2 minuti per lato.
- Sfuma con il vino e fai addensare il fondo.

Spezzatino con patate | carne | 100 | 🍲 | pc
Spezzatino=400 g; Patate=3 pz; Carote=2 pz; Cipolle=1 pz; Passata di pomodoro=200 g; Vino rosso=100 ml; Brodo|Dado=300 ml; Rosmarino=q.b.; Olio extravergine di oliva=3 cucchiai
- Rosola la carne infarinata nell'olio, poi aggiungi cipolla e carote.
- Sfuma con il vino, aggiungi passata, brodo e rosmarino.
- Cuoci coperto a fuoco basso per un'ora.
- Aggiungi le patate a pezzi e cuoci altri 30 minuti.

Salsiccia e peperoni | carne | 35 | 🌭 | pc
Salsiccia=4 pz; Peperoni=2 pz; Cipolle=1 pz; Olio extravergine di oliva=3 cucchiai; Sale=q.b.
- Taglia peperoni e cipolla a listarelle e stufali in padella con olio per 15 minuti.
- Rosola a parte le salsicce bucherellate.
- Unisci le salsicce ai peperoni e cuoci insieme 10 minuti.

Lonza al latte | carne | 70 | 🥩 | pc
Lonza di maiale|Lonza=400 g; Latte=400 ml; Burro=20 g; Rosmarino=q.b.; Sale=q.b.; Pepe=q.b.
- Rosola la lonza nel burro su tutti i lati.
- Copri con il latte, aggiungi rosmarino, sale e pepe.
- Cuoci coperto a fuoco basso per un'ora girandola ogni tanto.
- Affetta e servi con il sughetto frullato.

Tagliata con rucola e grana | carne | 15 | 🥩 | pc
Tagliata|Controfiletto|Bistecca=400 g; Rucola=60 g; Parmigiano Reggiano|Grana Padano=30 g; Pomodorini=8 pz; Aceto balsamico=q.b.; Olio extravergine di oliva=2 cucchiai; Sale grosso|Sale=q.b.
- Cuoci la carne su una piastra rovente 3-4 minuti per lato.
- Lasciala riposare 5 minuti e tagliala a fette.
- Servila su un letto di rucola con pomodorini e scaglie di grana.
- Condisci con olio, sale grosso e aceto balsamico.

Pollo al curry con riso | carne | 30 | 🍛 | pc
Petto di pollo=350 g; Curry=2 cucchiaini; Latte di cocco|Panna da cucina=200 ml; Cipolle=1 pz; Riso basmati|Riso=150 g; Olio extravergine di oliva=2 cucchiai; Sale=q.b.
- Cuoci il riso basmati.
- Rosola la cipolla e il pollo a cubetti.
- Aggiungi il curry, poi il latte di cocco, e cuoci 10 minuti.
- Servi con il riso.

Straccetti di pollo e verdure | carne | 20 | 🥢 | pc
Petto di pollo=300 g; Zucchine=1 pz; Peperoni=1 pz; Carote=1 pz; Salsa di soia=3 cucchiai; Zenzero=q.b.; Olio di semi|Olio extravergine di oliva=2 cucchiai
- Taglia pollo e verdure a listarelle.
- Salta le verdure in padella ben calda 5 minuti.
- Aggiungi il pollo e cuoci 5 minuti.
- Sfuma con salsa di soia e zenzero grattugiato.

Involtini prosciutto e formaggio | carne | 25 | 🥩 | pc
Fettine di manzo|Fettine di vitello=300 g; Prosciutto cotto=4 fette; Fontina|Sottilette=60 g; Vino bianco=50 ml; Burro=20 g; Sale=q.b.
- Su ogni fettina metti prosciutto e formaggio, arrotola e chiudi con uno stecchino.
- Rosola gli involtini nel burro.
- Sfuma con il vino e cuoci coperto 10 minuti.

Carne alla pizzaiola | carne | 25 | 🍅 | pc
Fettine di manzo=350 g; Pomodori pelati|Passata di pomodoro=300 g; Aglio=1 spicchio; Origano=q.b.; Olio extravergine di oliva=3 cucchiai; Sale=q.b.
- Soffriggi l'aglio, aggiungi i pelati e cuoci 10 minuti.
- Adagia le fettine nel sugo con origano e sale.
- Cuoci coperto 5-8 minuti.

Ossobuco alla milanese | carne | 100 | 🥩 | pc
Ossobuco=2 pz; Farina 00=2 cucchiai; Burro=30 g; Cipolle=1/2 pz; Vino bianco=100 ml; Brodo|Dado=300 ml; Limoni=1 pz; Prezzemolo=q.b.; Aglio=1 spicchio
- Incidi il bordo degli ossibuchi, infarinali e rosolali nel burro con la cipolla.
- Sfuma con il vino e aggiungi il brodo.
- Cuoci coperto a fuoco basso per 90 minuti.
- Prima di servire cospargi con gremolada: scorza di limone, aglio e prezzemolo tritati.

Pollo alla cacciatora | carne | 60 | 🍗 | pc
Cosce di pollo|Pollo=4 pz; Pomodori pelati=300 g; Olive nere=40 g; Cipolle=1 pz; Rosmarino=q.b.; Vino rosso=100 ml; Olio extravergine di oliva=3 cucchiai
- Rosola il pollo nell'olio, aggiungi la cipolla affettata.
- Sfuma con il vino.
- Aggiungi pelati, olive e rosmarino e cuoci coperto 40 minuti.

Salmone al forno al limone | pesce | 25 | 🐟 | pc
Salmone fresco|Salmone=300 g; Limoni=1 pz; Prezzemolo|Aneto=q.b.; Olio extravergine di oliva=2 cucchiai; Sale=q.b.; Pepe=q.b.
- Metti i tranci di salmone in una teglia con carta forno.
- Condisci con olio, sale, pepe e fette di limone.
- Cuoci a 200° per 15 minuti.
- Completa con prezzemolo.

Orata al cartoccio | pesce | 35 | 🐟 | pc
Orata=2 pz; Pomodorini=10 pz; Olive taggiasche|Olive=30 g; Prezzemolo=q.b.; Aglio=1 spicchio; Vino bianco=50 ml; Olio extravergine di oliva=2 cucchiai
- Metti l'orata pulita su un foglio di carta forno.
- Aggiungi pomodorini, olive, aglio, prezzemolo, olio e vino.
- Chiudi bene il cartoccio.
- Cuoci a 200° per 25 minuti.

Branzino al forno con patate | pesce | 45 | 🐟 | pc
Branzino|Spigola=2 pz; Patate=3 pz; Limoni=1 pz; Rosmarino=q.b.; Aglio=1 spicchio; Olio extravergine di oliva=4 cucchiai; Sale=q.b.
- Taglia le patate a fette sottili e falle precuocere in forno a 200° per 15 minuti con olio e sale.
- Farcisci i branzini con limone, aglio e rosmarino.
- Adagiali sulle patate e cuoci altri 25 minuti.

Pesce spada alla ghiotta | pesce | 30 | 🐟 | pc
Pesce spada=350 g; Pomodorini=10 pz; Olive verdi|Olive=40 g; Capperi=1 cucchiaio; Cipolle=1/2 pz; Basilico=q.b.; Olio extravergine di oliva=3 cucchiai
- Soffriggi la cipolla, aggiungi pomodorini, olive e capperi e cuoci 10 minuti.
- Adagia le fette di pesce spada nel sugo.
- Cuoci coperto 3-4 minuti per lato.
- Completa con basilico.

Gamberi aglio e prezzemolo | pesce | 15 | 🦐 | pc
Gamberi|Mazzancolle=400 g; Aglio=3 spicchi; Prezzemolo=q.b.; Peperoncino=q.b.; Vino bianco=50 ml; Limoni=1/2 pz; Olio extravergine di oliva=3 cucchiai
- Scalda olio, aglio e peperoncino in padella.
- Aggiungi i gamberi e cuoci 2 minuti.
- Sfuma con il vino e cuoci ancora 2 minuti.
- Completa con prezzemolo e succo di limone.

Impepata di cozze | pesce | 25 | 🦪 | pc
Cozze=1 kg; Aglio=2 spicchi; Prezzemolo=q.b.; Pepe nero|Pepe=q.b.; Limoni=1 pz; Pane|Pane casereccio=4 fette; Olio extravergine di oliva=2 cucchiai
- Pulisci bene le cozze.
- In una pentola larga scalda olio e aglio, aggiungi le cozze e copri.
- Quando si aprono aggiungi tanto pepe e prezzemolo.
- Servi con limone e pane tostato.

Calamari fritti | pesce | 25 | 🦑 | pc
Calamari=400 g; Farina 00|Semola=80 g; Olio di semi|Olio per friggere=500 ml; Limoni=1 pz; Sale=q.b.
- Pulisci i calamari e tagliali ad anelli.
- Asciugali bene e passali nella farina.
- Friggili in olio caldo per 2 minuti.
- Sala e servi con limone.

Merluzzo al pomodoro | pesce | 25 | 🐟 | pc
Filetti di merluzzo|Merluzzo=350 g; Passata di pomodoro=250 g; Olive nere=30 g; Capperi=1 cucchiaio; Aglio=1 spicchio; Prezzemolo=q.b.; Olio extravergine di oliva=2 cucchiai
- Soffriggi l'aglio, aggiungi passata, olive e capperi e cuoci 10 minuti.
- Adagia i filetti nel sugo.
- Cuoci coperto 8-10 minuti.
- Completa con prezzemolo.

Tonno scottato al sesamo | pesce | 15 | 🐟 | pc
Tonno fresco=300 g; Semi di sesamo=40 g; Salsa di soia=2 cucchiai; Rucola|Insalata=60 g; Limoni=1/2 pz; Olio extravergine di oliva=1 cucchiaio
- Spennella il tonno con salsa di soia e passalo nel sesamo.
- Scottalo in padella rovente 1 minuto per lato.
- Taglialo a fette e servilo sulla rucola con limone.

Polpo e patate | pesce | 70 | 🐙 | pc
Polpo=800 g; Patate=3 pz; Prezzemolo=q.b.; Limoni=1 pz; Aglio=1 spicchio; Olio extravergine di oliva=4 cucchiai; Sale=q.b.
- Cuoci il polpo in acqua bollente per 45 minuti e lascialo intiepidire nell'acqua.
- Lessa le patate e tagliale a cubetti.
- Taglia il polpo a pezzi e uniscilo alle patate.
- Condisci con olio, limone, aglio, prezzemolo e sale.

Baccalà alla livornese | pesce | 35 | 🐟 | pc
Baccalà=400 g; Pomodori pelati=300 g; Aglio=1 spicchio; Prezzemolo=q.b.; Farina 00=2 cucchiai; Olio extravergine di oliva=3 cucchiai
- Usa baccalà già dissalato, taglialo a pezzi e infarinalo.
- Dora i pezzi nell'olio e mettili da parte.
- Prepara un sugo con aglio e pelati, 10 minuti.
- Cuoci il baccalà nel sugo 10 minuti e completa con prezzemolo.

Alici gratinate | pesce | 25 | 🐟 | pc
Alici|Acciughe=400 g; Pangrattato=60 g; Prezzemolo=q.b.; Aglio=1 spicchio; Pecorino=20 g; Olio extravergine di oliva=3 cucchiai
- Pulisci le alici aprendole a libro.
- Mescola pangrattato, prezzemolo, aglio tritato e pecorino.
- Disponi le alici in teglia e coprile con la panatura e un filo d'olio.
- Gratina a 200° per 10 minuti.

Bastoncini di pesce con purè | pesce | 30 | 🐟 | pc
Bastoncini di pesce|Bastoncini di pesce surgelati=10 pz; Patate=3 pz; Latte=100 ml; Burro=20 g; Noce moscata=q.b.; Sale=q.b.
- Lessa le patate, schiacciale e lavorale con latte caldo, burro e noce moscata.
- Cuoci i bastoncini in forno o in padella seguendo la confezione.
- Servi con il purè.

Seppie con piselli | pesce | 45 | 🦑 | pc
Seppie=500 g; Piselli surgelati|Piselli in scatola=250 g; Passata di pomodoro=200 g; Cipolle=1/2 pz; Vino bianco=50 ml; Prezzemolo=q.b.; Olio extravergine di oliva=3 cucchiai
- Taglia le seppie a listarelle.
- Soffriggi la cipolla, aggiungi le seppie e sfuma con il vino.
- Unisci passata e piselli e cuoci coperto 30 minuti.
- Completa con prezzemolo.

Frittata di zucchine | veg | 20 | 🥒 | pc
Uova=4 pz; Zucchine=2 pz; Parmigiano Reggiano|Grana Padano=30 g; Cipolle=1/2 pz; Olio extravergine di oliva=2 cucchiai; Sale=q.b.
- Rosola cipolla e zucchine a rondelle in padella.
- Sbatti le uova con parmigiano e sale e versale sulle zucchine.
- Cuoci a fuoco basso coperto, poi gira la frittata aiutandoti con un piatto.

Frittata di patate e cipolle | veg | 30 | 🥔 | pc
Uova=4 pz; Patate=2 pz; Cipolle=1 pz; Parmigiano Reggiano=20 g; Olio extravergine di oliva=3 cucchiai; Sale=q.b.
- Cuoci in padella patate a fettine sottili e cipolla per 15 minuti.
- Sbatti le uova con parmigiano e sale e versale in padella.
- Cuoci a fuoco basso, poi gira e completa la cottura.

Uova in purgatorio | veg | 20 | 🍳 | pc
Uova=4 pz; Passata di pomodoro=300 g; Aglio=1 spicchio; Basilico=q.b.; Pane=4 fette; Olio extravergine di oliva=2 cucchiai; Sale=q.b.
- Fai un sugo con olio, aglio e passata, 10 minuti.
- Fai 4 incavi e rompi un uovo in ognuno.
- Copri e cuoci 5-6 minuti finché l'albume è rappreso.
- Servi con basilico e pane tostato.

Parmigiana di melanzane | veg | 75 | 🍆 | pc
Melanzane=2 pz; Passata di pomodoro=400 g; Mozzarella=200 g; Parmigiano Reggiano=60 g; Basilico=q.b.; Aglio=1 spicchio; Olio di semi|Olio extravergine di oliva=300 ml
- Affetta le melanzane, friggile o grigliale.
- Prepara un sugo con aglio, passata e basilico.
- In una teglia alterna sugo, melanzane, mozzarella e parmigiano.
- Inforna a 180° per 30 minuti e lascia riposare prima di servire.

Peperoni ripieni | veg | 50 | 🫑 | pc
Peperoni=2 pz; Pangrattato=60 g; Parmigiano Reggiano=40 g; Uova=1 pz; Olive nere=30 g; Capperi=1 cucchiaio; Prezzemolo=q.b.; Olio extravergine di oliva=3 cucchiai
- Taglia i peperoni a metà ed elimina semi e filamenti.
- Mescola pangrattato, parmigiano, uovo, olive, capperi e prezzemolo.
- Riempi i peperoni, condisci con olio.
- Cuoci a 190° per 35 minuti.

Zucchine ripiene di ricotta | veg | 40 | 🥒 | pc
Zucchine|Zucchine tonde=3 pz; Ricotta=150 g; Parmigiano Reggiano=30 g; Uova=1 pz; Pangrattato=2 cucchiai; Basilico=q.b.; Olio extravergine di oliva=2 cucchiai
- Taglia le zucchine a metà e scava la polpa.
- Trita la polpa e mescolala con ricotta, parmigiano, uovo e basilico.
- Riempi le zucchine, cospargi di pangrattato e olio.
- Cuoci a 190° per 25 minuti.

Polpette di melanzane | veg | 45 | 🍆 | pc
Melanzane=2 pz; Pangrattato=80 g; Uova=1 pz; Parmigiano Reggiano=40 g; Aglio=1 spicchio; Basilico=q.b.; Olio di semi|Olio per friggere=300 ml
- Cuoci le melanzane a cubetti in acqua o al forno e strizzale bene.
- Schiacciale e impastale con pangrattato, uovo, parmigiano, aglio e basilico.
- Forma le polpette e friggile o cuocile in forno a 200° per 20 minuti.

Burger di ceci | veg | 30 | 🍔 | pc
Ceci=240 g; Pangrattato=40 g; Cipolle=1/2 pz; Prezzemolo=q.b.; Cumino=q.b.; Panini per hamburger=2 pz; Insalata|Lattuga=q.b.; Pomodori=1 pz
- Frulla i ceci scolati con cipolla, prezzemolo e cumino.
- Aggiungi il pangrattato e forma due burger.
- Cuocili in padella con poco olio 4 minuti per lato.
- Servili nel panino con insalata e pomodoro.

Omelette al formaggio | veg | 10 | 🍳 | pc
Uova=4 pz; Emmental|Fontina|Sottilette=60 g; Latte=2 cucchiai; Burro=10 g; Erba cipollina=q.b.; Sale=q.b.
- Sbatti le uova con latte e sale.
- Versale nel burro caldo e cuoci a fuoco medio senza mescolare.
- Quando è quasi rappresa aggiungi il formaggio e chiudi a metà.

Tofu saltato con verdure e riso | veg | 25 | 🥢 | pc
Tofu=250 g; Peperoni=1 pz; Zucchine=1 pz; Carote=1 pz; Salsa di soia=3 cucchiai; Zenzero=q.b.; Riso basmati|Riso=150 g; Olio di semi=2 cucchiai
- Cuoci il riso.
- Rosola il tofu a cubetti finché è dorato.
- Aggiungi le verdure a listarelle e saltale 5 minuti.
- Condisci con salsa di soia e zenzero e servi con il riso.

Cavolfiore gratinato | veg | 45 | 🥦 | pc
Cavolfiore=1 pz; Besciamella=200 ml; Parmigiano Reggiano=40 g; Pangrattato=2 cucchiai; Burro=10 g
- Lessa le cimette di cavolfiore per 8 minuti.
- Mettile in una pirofila con la besciamella.
- Copri con parmigiano, pangrattato e fiocchetti di burro.
- Gratina a 200° per 20 minuti.

Uova in camicia con asparagi | veg | 20 | 🌱 | pc
Uova=4 pz; Asparagi=300 g; Parmigiano Reggiano=30 g; Burro=20 g; Aceto=1 cucchiaio; Sale=q.b.
- Lessa o cuoci al vapore gli asparagi.
- Porta a leggero bollore acqua con aceto e cuoci le uova in camicia 3 minuti.
- Servi le uova sugli asparagi con burro fuso e parmigiano.

Polenta concia | veg | 20 | 🌽 | pc
Polenta istantanea|Polenta=200 g; Fontina=100 g; Burro=30 g; Parmigiano Reggiano=30 g; Sale=q.b.
- Porta a bollore circa 800 ml d'acqua salata e versa la polenta a pioggia.
- Cuoci mescolando secondo la confezione.
- A fuoco spento unisci fontina a cubetti, burro e parmigiano.

Chili di fagioli | veg | 35 | 🌶️ | pc
Fagioli rossi|Fagioli=400 g; Mais in scatola|Mais=150 g; Passata di pomodoro=300 g; Cipolle=1 pz; Peperoni=1 pz; Paprika=1 cucchiaino; Cumino=q.b.; Peperoncino=q.b.; Olio extravergine di oliva=2 cucchiai
- Soffriggi cipolla e peperone a dadini.
- Aggiungi le spezie, poi passata, fagioli e mais.
- Cuoci 20 minuti finché si addensa.

Insalata caprese | insalate | 10 | 🍅 | pc
Pomodori|Pomodori cuore di bue=3 pz; Mozzarella di bufala|Mozzarella=250 g; Basilico=q.b.; Origano=q.b.; Olio extravergine di oliva=3 cucchiai; Sale=q.b.
- Affetta pomodori e mozzarella.
- Alternali nel piatto con foglie di basilico.
- Condisci con olio, sale e origano.

Insalata di riso | insalate | 30 | 🍚 | p
Riso|Riso Originario|Riso parboiled=180 g; Tonno in scatola=160 g; Wurstel=2 pz; Sottaceti|Giardiniera=150 g; Uova=2 pz; Olive verdi=40 g; Mais in scatola|Mais=100 g; Emmental=60 g; Olio extravergine di oliva=3 cucchiai
- Lessa il riso al dente, scolalo e raffreddalo sotto l'acqua.
- Rassoda le uova (9 minuti) e tagliale a pezzi.
- Taglia wurstel ed emmental a cubetti.
- Mescola tutto con tonno, sottaceti, olive, mais e olio.

Pasta fredda pomodorini e mozzarella | insalate | 20 | 🍅 | p
Fusilli|Farfalle|Penne=180 g; Pomodorini=15 pz; Mozzarelline|Mozzarella=150 g; Basilico=q.b.; Olive nere=30 g; Olio extravergine di oliva=3 cucchiai; Sale=q.b.
- Cuoci la pasta, scolala e raffreddala con un filo d'olio.
- Taglia pomodorini e mozzarelline.
- Mescola tutto con olive, basilico, olio e sale.

Insalata di tonno e fagioli | insalate | 10 | 🫘 | pc
Fagioli cannellini|Fagioli=240 g; Tonno in scatola=160 g; Cipolle rosse|Cipolle di Tropea=1/2 pz; Prezzemolo=q.b.; Olio extravergine di oliva=3 cucchiai; Aceto=1 cucchiaio; Sale=q.b.
- Sciacqua i fagioli e scolali.
- Affetta sottile la cipolla.
- Mescola con tonno, prezzemolo, olio, aceto e sale.

Panzanella | insalate | 20 | 🍞 | p
Pane casereccio|Pane toscano|Pane=200 g; Pomodori=3 pz; Cetrioli=1 pz; Cipolle rosse=1/2 pz; Basilico=q.b.; Olio extravergine di oliva=4 cucchiai; Aceto di vino rosso|Aceto=2 cucchiai; Sale=q.b.
- Bagna il pane raffermo in acqua e aceto e strizzalo bene.
- Taglia pomodori, cetriolo e cipolla.
- Mescola con il pane sbriciolato, basilico, olio e sale.
- Lascia riposare in frigo 30 minuti.

Insalata greca | insalate | 10 | 🥗 | pc
Pomodori=2 pz; Cetrioli=1 pz; Feta=150 g; Olive nere=50 g; Cipolle rosse=1/2 pz; Origano=q.b.; Olio extravergine di oliva=3 cucchiai
- Taglia pomodori, cetriolo e cipolla.
- Aggiungi le olive e la feta a cubetti.
- Condisci con olio e origano.

Insalata di pollo, avocado e mais | insalate | 20 | 🥑 | pc
Petto di pollo=250 g; Avocado=1 pz; Mais in scatola|Mais=100 g; Insalata in busta|Insalata=100 g; Pomodorini=8 pz; Limoni=1/2 pz; Olio extravergine di oliva=2 cucchiai; Sale=q.b.
- Cuoci il pollo alla piastra e taglialo a striscioline.
- Taglia avocado e pomodorini.
- Mescola con insalata e mais e condisci con olio, limone e sale.

Vitello tonnato | insalate | 60 | 🥩 | pc
Vitello|Fesa di tacchino fresca=400 g; Tonno in scatola=80 g; Maionese=100 g; Capperi=1 cucchiaio; Acciughe sott'olio=2 pz; Sale=q.b.
- Lessa la carne in acqua salata aromatizzata per 45 minuti e lasciala raffreddare.
- Frulla tonno, maionese, acciughe, capperi e un po' di brodo di cottura.
- Affetta sottile la carne e coprila con la salsa.

Couscous con verdure e ceci | insalate | 20 | 🥙 | pc
Couscous=160 g; Zucchine=1 pz; Peperoni=1 pz; Pomodorini=8 pz; Ceci=120 g; Menta|Basilico=q.b.; Limoni=1/2 pz; Olio extravergine di oliva=3 cucchiai
- Reidrata il couscous con acqua bollente salata in uguale peso, coperto 5 minuti, poi sgranalo.
- Salta zucchine e peperoni a dadini in padella.
- Mescola con couscous, ceci, pomodorini, menta, olio e limone.

Carpaccio di bresaola, rucola e grana | insalate | 5 | 🥓 | pc
Bresaola=100 g; Rucola=50 g; Parmigiano Reggiano|Grana Padano=30 g; Limoni=1/2 pz; Olio extravergine di oliva=2 cucchiai
- Disponi la bresaola nel piatto.
- Copri con rucola e scaglie di grana.
- Condisci con olio e limone.

Insalata di farro | insalate | 35 | 🌾 | p
Farro=160 g; Pomodorini=10 pz; Feta=100 g; Cetrioli=1 pz; Olive=30 g; Basilico=q.b.; Olio extravergine di oliva=3 cucchiai
- Lessa il farro, scolalo e raffreddalo.
- Taglia pomodorini, cetriolo e feta.
- Mescola tutto con olive, basilico e olio.

Pasta e fagioli | zuppe | 45 | 🫘 | pc
Ditalini|Pasta mista|Tubetti=120 g; Fagioli borlotti|Fagioli=400 g; Passata di pomodoro=150 g; Cipolle=1/2 pz; Carote=1 pz; Sedano=1 pz; Rosmarino=q.b.; Olio extravergine di oliva=3 cucchiai; Parmigiano Reggiano=q.b.
- Soffriggi cipolla, carota e sedano tritati con rosmarino.
- Aggiungi fagioli e passata, copri d'acqua e cuoci 20 minuti.
- Frulla metà dei fagioli per renderla cremosa.
- Cuoci la pasta nella minestra e servi con olio crudo e parmigiano.

Minestrone di verdure | zuppe | 50 | 🥕 | pc
Patate=1 pz; Carote=2 pz; Zucchine=1 pz; Sedano=1 pz; Cipolle=1/2 pz; Fagioli borlotti|Fagioli=120 g; Piselli surgelati|Piselli=80 g; Pomodori pelati=150 g; Ditalini|Pastina|Riso=80 g; Olio extravergine di oliva=3 cucchiai; Parmigiano Reggiano=q.b.
- Taglia tutte le verdure a dadini.
- Soffriggi la cipolla, aggiungi le verdure e i pelati e copri d'acqua.
- Cuoci 35 minuti, poi aggiungi pasta o riso e cuoci ancora.
- Servi con olio e parmigiano. In alternativa usa il minestrone surgelato.

Pasta e ceci | zuppe | 35 | 🥣 | pc
Ditalini|Pasta mista=120 g; Ceci=400 g; Aglio=1 spicchio; Rosmarino=q.b.; Passata di pomodoro=100 g; Olio extravergine di oliva=3 cucchiai; Sale=q.b.
- Soffriggi aglio e rosmarino nell'olio.
- Aggiungi ceci e passata, copri d'acqua e cuoci 15 minuti.
- Frulla una parte dei ceci.
- Cuoci la pasta nella minestra.

Zuppa di lenticchie | zuppe | 45 | 🥣 | pc
Lenticchie=200 g; Carote=1 pz; Cipolle=1/2 pz; Sedano=1 pz; Passata di pomodoro=100 g; Alloro=1 foglia; Olio extravergine di oliva=3 cucchiai; Pane=4 fette
- Soffriggi carota, cipolla e sedano tritati.
- Aggiungi lenticchie sciacquate, passata e alloro, copri d'acqua.
- Cuoci 35 minuti, aggiungendo acqua se serve.
- Servi con crostini di pane.

Vellutata di zucca | zuppe | 35 | 🎃 | c
Zucca=600 g; Patate=1 pz; Cipolle=1/2 pz; Brodo|Dado|Brodo vegetale pronto=500 ml; Panna da cucina=50 ml; Olio extravergine di oliva=2 cucchiai
- Rosola la cipolla, aggiungi zucca e patata a cubetti.
- Copri con il brodo e cuoci 20 minuti.
- Frulla tutto e aggiungi la panna.
- Servi con un filo d'olio e crostini.

Crema di patate e porri | zuppe | 35 | 🥔 | c
Patate=3 pz; Porri=1 pz; Brodo|Dado|Brodo vegetale pronto=600 ml; Burro=20 g; Panna da cucina=50 ml
- Stufa il porro affettato nel burro.
- Aggiungi le patate a cubetti e il brodo e cuoci 20 minuti.
- Frulla e completa con la panna.

Stracciatella in brodo | zuppe | 15 | 🥚 | c
Brodo|Dado=800 ml; Uova=2 pz; Parmigiano Reggiano=40 g; Noce moscata=q.b.; Prezzemolo=q.b.
- Sbatti le uova con parmigiano, noce moscata e prezzemolo.
- Porta il brodo a bollore e versa le uova mescolando con una forchetta.
- Cuoci un minuto finché si formano gli straccetti.

Tortellini in brodo | zuppe | 15 | 🥟 | c
Tortellini=250 g; Brodo|Dado=1 l; Parmigiano Reggiano=q.b.
- Porta il brodo a bollore.
- Cuoci i tortellini nel brodo secondo la confezione.
- Servi con parmigiano.

Ribollita | zuppe | 70 | 🥬 | pc
Cavolo nero=300 g; Fagioli cannellini|Fagioli=240 g; Pane toscano|Pane casereccio|Pane=150 g; Patate=1 pz; Carote=1 pz; Sedano=1 pz; Cipolle=1/2 pz; Pomodori pelati=150 g; Olio extravergine di oliva=4 cucchiai
- Soffriggi cipolla, carota e sedano, aggiungi patata, cavolo nero a strisce e pelati.
- Unisci i fagioli, copri d'acqua e cuoci 45 minuti.
- In una pentola alterna strati di pane raffermo e zuppa.
- Lascia riposare, poi riscalda e servi con olio crudo.

Pastina in brodo | zuppe | 15 | 🥣 | c
Pastina|Pastina stelline=80 g; Brodo|Dado|Brodo vegetale pronto=700 ml; Parmigiano Reggiano=30 g; Burro=10 g
- Porta il brodo a bollore.
- Cuoci la pastina nel brodo.
- A fuoco spento aggiungi burro e parmigiano.

Patate al forno | contorni | 45 | 🥔 | pc
Patate=4 pz; Rosmarino=q.b.; Aglio=2 spicchi; Olio extravergine di oliva=4 cucchiai; Sale=q.b.
- Taglia le patate a spicchi e asciugale.
- Condiscile con olio, sale, aglio e rosmarino.
- Cuoci a 200° per 40 minuti girandole a metà.

Purè di patate | contorni | 30 | 🥔 | pc
Patate=4 pz; Latte=150 ml; Burro=30 g; Parmigiano Reggiano=20 g; Noce moscata=q.b.; Sale=q.b.
- Lessa le patate con la buccia, sbucciale e schiacciale.
- Aggiungi latte caldo, burro e parmigiano.
- Mescola sul fuoco fino a una crema e aggiusta di sale e noce moscata.

Zucchine trifolate | contorni | 20 | 🥒 | pc
Zucchine=3 pz; Aglio=1 spicchio; Prezzemolo=q.b.; Olio extravergine di oliva=3 cucchiai; Sale=q.b.
- Taglia le zucchine a rondelle.
- Cuocile in padella con olio e aglio a fuoco vivace per 10 minuti.
- Completa con sale e prezzemolo.

Peperonata | contorni | 40 | 🫑 | pc
Peperoni=3 pz; Cipolle=1 pz; Pomodori pelati=200 g; Basilico=q.b.; Olio extravergine di oliva=3 cucchiai; Sale=q.b.
- Taglia peperoni e cipolla a listarelle.
- Stufali in padella con olio per 10 minuti.
- Aggiungi i pelati e cuoci coperto 20 minuti.
- Completa con basilico.

Spinaci saltati | contorni | 15 | 🥬 | pc
Spinaci|Spinaci novelli|Spinaci surgelati=500 g; Aglio=1 spicchio; Olio extravergine di oliva=2 cucchiai; Parmigiano Reggiano=q.b.; Sale=q.b.
- Lava gli spinaci e cuocili in padella con il coperchio finché appassiscono.
- Aggiungi olio e aglio e saltali 3 minuti.
- Sala e aggiungi parmigiano a piacere.

Funghi trifolati | contorni | 20 | 🍄 | pc
Funghi champignon|Funghi=400 g; Aglio=1 spicchio; Prezzemolo=q.b.; Burro=10 g; Olio extravergine di oliva=2 cucchiai; Sale=q.b.
- Pulisci e affetta i funghi.
- Cuocili in padella con olio, burro e aglio a fuoco vivace per 10 minuti.
- Completa con sale e prezzemolo.

Verdure grigliate | contorni | 30 | 🍆 | pc
Melanzane=1 pz; Zucchine=2 pz; Peperoni=1 pz; Olio extravergine di oliva=4 cucchiai; Aglio=1 spicchio; Prezzemolo|Menta=q.b.; Aceto balsamico=q.b.
- Affetta le verdure.
- Grigliale su una piastra ben calda.
- Condiscile con olio, aglio, erbe e un goccio di aceto balsamico.

Melanzane a funghetto | contorni | 30 | 🍆 | pc
Melanzane=2 pz; Pomodorini=10 pz; Aglio=1 spicchio; Basilico=q.b.; Olio extravergine di oliva=5 cucchiai; Sale=q.b.
- Taglia le melanzane a cubetti e rosolale in abbondante olio.
- Aggiungi aglio e pomodorini tagliati.
- Cuoci 10 minuti e completa con basilico.

Fagiolini in padella | contorni | 25 | 🫛 | pc
Fagiolini=400 g; Aglio=1 spicchio; Pomodorini=6 pz; Olio extravergine di oliva=3 cucchiai; Sale=q.b.
- Lessa i fagiolini per 8 minuti.
- Saltali in padella con olio, aglio e pomodorini per 5 minuti.

Carote al burro | contorni | 25 | 🥕 | pc
Carote=5 pz; Burro=20 g; Zucchero=1 cucchiaino; Prezzemolo=q.b.; Sale=q.b.
- Taglia le carote a rondelle.
- Cuocile in padella con burro, zucchero e un dito d'acqua, coperte, per 15 minuti.
- Scopri e lasciale glassare. Completa con prezzemolo.

Insalata mista | contorni | 10 | 🥗 | pc
Insalata|Lattuga|Insalata in busta=1 pz; Pomodori=2 pz; Carote=1 pz; Olio extravergine di oliva=3 cucchiai; Aceto=1 cucchiaio; Sale=q.b.
- Lava e asciuga l'insalata.
- Aggiungi pomodori a spicchi e carota grattugiata.
- Condisci con olio, aceto e sale.

Broccoli ripassati | contorni | 20 | 🥦 | pc
Broccoli=500 g; Aglio=1 spicchio; Peperoncino=q.b.; Olio extravergine di oliva=3 cucchiai; Sale=q.b.
- Lessa le cimette di broccoli per 5 minuti.
- Ripassale in padella con olio, aglio e peperoncino.

Piselli al prosciutto | contorni | 20 | 🫛 | pc
Piselli surgelati|Piselli=400 g; Prosciutto cotto=60 g; Cipolle=1/2 pz; Burro=15 g; Sale=q.b.
- Stufa la cipolla nel burro.
- Aggiungi i piselli e un goccio d'acqua e cuoci 10 minuti.
- Unisci il prosciutto a dadini e cuoci 2 minuti.

Pizza margherita fatta in casa | pizza | 180 | 🍕 | c
Farina 00|Farina per pizza=300 g; Lievito di birra secco|Lievito di birra=3 g; Passata di pomodoro=200 g; Mozzarella per pizza|Mozzarella=200 g; Basilico=q.b.; Olio extravergine di oliva=2 cucchiai; Sale=q.b.
- Impasta farina, lievito, 180 ml d'acqua tiepida, olio e sale per 10 minuti.
- Lascia lievitare coperto 2 ore.
- Stendi in teglia, condisci con passata, sale e olio e cuoci a 250° per 10 minuti.
- Aggiungi la mozzarella e cuoci altri 5 minuti. Completa con basilico.

Focaccia al rosmarino | pizza | 180 | 🫓 |
Farina 00=300 g; Lievito di birra secco|Lievito di birra=4 g; Olio extravergine di oliva=50 ml; Sale grosso|Sale=q.b.; Rosmarino=q.b.
- Impasta farina, lievito, 200 ml d'acqua e metà olio.
- Lascia lievitare 2 ore, stendi in teglia oliata e fai le fossette con le dita.
- Condisci con emulsione di olio e acqua, sale grosso e rosmarino.
- Cuoci a 220° per 20 minuti.

Piadina crudo, squacquerone e rucola | pizza | 10 | 🫓 | pc
Piadine|Piadina=2 pz; Prosciutto crudo=100 g; Squacquerone|Stracchino|Crescenza=120 g; Rucola=40 g
- Scalda le piadine in padella un minuto per lato.
- Spalma lo squacquerone.
- Aggiungi prosciutto e rucola e chiudi a metà.

Toast prosciutto e formaggio | pizza | 10 | 🥪 | pc
Pane in cassetta|Pancarrè=4 fette; Prosciutto cotto=80 g; Sottilette|Fontina=4 pz; Burro=10 g
- Farcisci il pane con prosciutto e formaggio.
- Spennella l'esterno con poco burro.
- Tosta in padella o tostiera finché il formaggio fila.

Torta salata spinaci e ricotta | pizza | 50 | 🥧 | pc
Pasta sfoglia=1 rotolo; Spinaci surgelati|Spinaci=400 g; Ricotta=250 g; Uova=1 pz; Parmigiano Reggiano=40 g; Sale=q.b.
- Cuoci e strizza bene gli spinaci.
- Mescolali con ricotta, uovo, parmigiano e sale.
- Stendi la sfoglia in una tortiera, riempi e ripiega i bordi.
- Cuoci a 190° per 35 minuti.

Quiche lorraine | pizza | 50 | 🥧 | pc
Pasta brisé=1 rotolo; Pancetta a cubetti|Pancetta=150 g; Uova=3 pz; Panna da cucina|Panna fresca=200 ml; Emmental|Gruyère=80 g; Noce moscata=q.b.
- Rosola la pancetta senza olio.
- Sbatti uova, panna, formaggio grattugiato e noce moscata.
- Stendi la brisé nella tortiera, aggiungi pancetta e crema.
- Cuoci a 180° per 35 minuti.

Calzone al forno | pizza | 40 | 🍕 | c
Pasta per pizza|Base per pizza=1 confezione; Prosciutto cotto=100 g; Mozzarella=150 g; Ricotta=100 g; Passata di pomodoro=50 g
- Stendi la pasta e farcisci metà con ricotta, prosciutto e mozzarella.
- Chiudi a mezzaluna sigillando i bordi.
- Spennella con poca passata e cuoci a 220° per 20 minuti.

Club sandwich | pizza | 20 | 🥪 | p
Pane in cassetta|Pancarrè=6 fette; Petto di pollo=200 g; Pancetta=4 fette; Insalata|Lattuga=q.b.; Pomodori=1 pz; Maionese=2 cucchiai
- Cuoci il pollo alla piastra e la pancetta in padella finché croccante.
- Tosta il pane.
- Componi a strati: pane, maionese, insalata, pomodoro, pollo, pancetta, pane.
- Taglia a triangoli e fissa con stecchini.

Quesadillas pollo e formaggio | pizza | 20 | 🌮 | c
Tortillas=4 pz; Petto di pollo=200 g; Emmental|Sottilette=100 g; Peperoni=1 pz; Cipolle=1/2 pz; Paprika=q.b.
- Cuoci pollo, peperone e cipolla a listarelle con la paprika.
- Distribuisci su metà delle tortillas con il formaggio e chiudi.
- Scaldale in padella 2 minuti per lato finché il formaggio fila.

Bruschette al pomodoro | salati | 15 | 🍅 |
Pane casereccio|Pane=4 fette; Pomodori=2 pz; Aglio=1 spicchio; Basilico=q.b.; Olio extravergine di oliva=3 cucchiai; Sale=q.b.
- Taglia i pomodori a dadini e condiscili con olio, sale e basilico.
- Tosta il pane e strofinalo con l'aglio.
- Distribuisci i pomodori sul pane.

Tagliere di salumi e formaggi | salati | 10 | 🧀 |
Prosciutto crudo=80 g; Salame=60 g; Parmigiano Reggiano=60 g; Pecorino=60 g; Olive=50 g; Grissini=1 confezione; Miele=q.b.
- Disponi salumi e formaggi a scaglie su un tagliere.
- Aggiungi olive, grissini e un po' di miele per i formaggi.

Crocchette di patate | salati | 50 | 🥔 |
Patate=500 g; Uova=1 pz; Parmigiano Reggiano=40 g; Pangrattato=80 g; Olio di semi|Olio per friggere=400 ml; Noce moscata=q.b.
- Lessa e schiaccia le patate.
- Impastale con uovo, parmigiano, noce moscata e sale.
- Forma le crocchette e passale nel pangrattato.
- Friggile in olio caldo finché dorate.

Hummus con verdure | salati | 10 | 🥕 |
Ceci=240 g; Tahina=2 cucchiai; Limoni=1/2 pz; Aglio=1 spicchio; Carote=2 pz; Cetrioli=1 pz; Olio extravergine di oliva=3 cucchiai
- Frulla ceci, tahina, limone, aglio e olio con poca acqua fino a una crema.
- Taglia carote e cetriolo a bastoncini.
- Servi l'hummus con un filo d'olio e le verdure.

Nachos con guacamole | salati | 15 | 🥑 |
Tortilla chips|Chips di mais=150 g; Avocado=1 pz; Pomodori=1 pz; Lime|Limoni=1 pz; Cipolle rosse=1/4 pz; Emmental|Sottilette=60 g; Sale=q.b.
- Schiaccia l'avocado con lime, sale, pomodoro e cipolla tritati.
- Distribuisci i nachos in una teglia con il formaggio e scaldali in forno 5 minuti.
- Servi con il guacamole.

Mozzarella in carrozza | salati | 25 | 🧀 |
Pane in cassetta|Pancarrè=4 fette; Mozzarella=125 g; Uova=2 pz; Latte=2 cucchiai; Pangrattato=q.b.; Olio di semi|Olio per friggere=300 ml
- Fai dei sandwich di pane e mozzarella ben scolata.
- Passali nell'uovo sbattuto con il latte e poi nel pangrattato.
- Friggili in olio caldo finché dorati.

Pizzette di sfoglia | salati | 25 | 🍕 |
Pasta sfoglia=1 rotolo; Passata di pomodoro=100 g; Mozzarella=100 g; Origano=q.b.
- Ritaglia dei dischetti di sfoglia.
- Condisci con passata, mozzarella a dadini e origano.
- Cuoci a 200° per 15 minuti.

Popcorn al burro | salati | 10 | 🍿 |
Popcorn=100 g; Burro=20 g; Sale=q.b.
- Scalda un filo d'olio in una pentola alta e aggiungi i chicchi.
- Copri e scuoti finché smettono di scoppiare.
- Condisci con burro fuso e sale.

Chips di patate al forno | salati | 35 | 🥔 |
Patate=2 pz; Olio extravergine di oliva=2 cucchiai; Paprika=q.b.; Sale=q.b.
- Affetta le patate sottilissime e asciugale.
- Condiscile con olio, sale e paprika.
- Cuoci su carta forno a 200° per 20-25 minuti girandole.

Uova ripiene al tonno | salati | 20 | 🥚 |
Uova=4 pz; Maionese=2 cucchiai; Tonno in scatola=80 g; Capperi=1 cucchiaino
- Rassoda le uova per 9 minuti e sgusciale.
- Dividile a metà e frulla i tuorli con tonno e maionese.
- Riempi gli albumi e decora con un cappero.

Muffin ai mirtilli | snackdolci | 35 | 🧁 |
Farina 00=200 g; Zucchero=100 g; Uova=1 pz; Latte=120 ml; Burro=80 g; Mirtilli=120 g; Lievito per dolci=8 g
- Mescola uovo, zucchero, latte e burro fuso.
- Aggiungi farina e lievito senza lavorare troppo, poi i mirtilli.
- Riempi i pirottini per 2/3.
- Cuoci a 180° per 20-25 minuti.

Biscotti con gocce di cioccolato | snackdolci | 30 | 🍪 |
Farina 00=200 g; Burro=100 g; Zucchero di canna|Zucchero=80 g; Uova=1 pz; Gocce di cioccolato=100 g; Lievito per dolci=4 g
- Lavora burro morbido e zucchero, poi aggiungi l'uovo.
- Unisci farina, lievito e gocce di cioccolato.
- Forma delle palline e schiacciale su carta forno.
- Cuoci a 180° per 12 minuti.

Banana bread | snackdolci | 60 | 🍌 |
Banane=2 pz; Farina 00=180 g; Zucchero di canna|Zucchero=80 g; Uova=1 pz; Burro=60 g; Lievito per dolci=8 g; Noci=40 g
- Schiaccia le banane mature.
- Aggiungi uovo, zucchero e burro fuso, poi farina e lievito.
- Unisci le noci tritate e versa in uno stampo da plumcake.
- Cuoci a 180° per 45 minuti.

Macedonia di frutta | snackdolci | 15 | 🍓 |
Fragole=150 g; Banane=1 pz; Kiwi=2 pz; Mele=1 pz; Arance=1 pz; Limoni=1/2 pz; Zucchero=1 cucchiaio
- Taglia tutta la frutta a pezzetti.
- Condisci con succo d'arancia, limone e zucchero.
- Lascia riposare in frigo 20 minuti.

Frappè alla banana | snackdolci | 5 | 🥤 |
Banane=2 pz; Latte=300 ml; Gelato=2 palline; Cacao amaro|Cacao solubile=q.b.
- Frulla banane, latte e gelato.
- Versa nei bicchieri e spolvera con cacao.

Fragole con panna | snackdolci | 10 | 🍓 |
Fragole=300 g; Panna fresca|Panna montata=150 ml; Zucchero a velo|Zucchero=1 cucchiaio
- Lava e taglia le fragole.
- Monta la panna con lo zucchero a velo.
- Servi le fragole con la panna.

Mele cotte alla cannella | snackdolci | 30 | 🍎 |
Mele=2 pz; Zucchero di canna|Zucchero=2 cucchiai; Cannella=q.b.; Burro=10 g; Uvetta=20 g
- Taglia le mele a spicchi.
- Cuocile in padella con burro, zucchero, cannella e uvetta per 15 minuti.
- Servile tiepide, anche con yogurt o gelato.

Barrette ai cereali fatte in casa | snackdolci | 30 | 🍫 |
Fiocchi d'avena=150 g; Miele=80 g; Mandorle=50 g; Cioccolato fondente=50 g
- Tosta avena e mandorle tritate in padella.
- Scalda il miele e mescolalo ai cereali.
- Pressa in una teglia con carta forno e lascia raffreddare.
- Taglia a barrette e decora con cioccolato fuso.

Tiramisù | dolci | 30 | 🍰 |
Savoiardi=150 g; Mascarpone=250 g; Uova=2 pz; Zucchero=60 g; Caffè=150 ml; Cacao amaro=q.b.
- Prepara il caffè e lascialo raffreddare.
- Monta i tuorli con lo zucchero, aggiungi il mascarpone e poi gli albumi montati a neve.
- Bagna i savoiardi nel caffè e alternali con la crema in una pirofila.
- Spolvera di cacao e lascia in frigo almeno 3 ore.

Panna cotta ai frutti di bosco | dolci | 20 | 🍮 |
Panna fresca=300 ml; Zucchero=50 g; Colla di pesce=4 g; Vaniglia|Vanillina=q.b.; Frutti di bosco=100 g
- Ammolla la colla di pesce in acqua fredda.
- Scalda panna, zucchero e vaniglia senza far bollire, poi sciogli la gelatina strizzata.
- Versa negli stampini e lascia in frigo 4 ore.
- Sforma e servi con i frutti di bosco.

Torta di mele | dolci | 60 | 🍎 |
Mele=3 pz; Farina 00=200 g; Zucchero=120 g; Uova=2 pz; Burro=80 g; Latte=80 ml; Lievito per dolci=8 g; Limoni=1 pz
- Monta uova e zucchero, aggiungi burro fuso, latte e scorza di limone.
- Unisci farina e lievito.
- Versa in tortiera e copri con le mele a fettine.
- Cuoci a 180° per 40-45 minuti.

Ciambellone | dolci | 55 | 🍩 |
Farina 00=250 g; Zucchero=150 g; Uova=3 pz; Olio di semi=80 ml; Latte=100 ml; Lievito per dolci=16 g; Limoni=1 pz
- Monta uova e zucchero finché chiari e spumosi.
- Aggiungi olio, latte e scorza di limone.
- Unisci farina e lievito e versa nello stampo a ciambella.
- Cuoci a 175° per 40 minuti.

Crostata di marmellata | dolci | 60 | 🥧 |
Farina 00=250 g; Burro=125 g; Zucchero=100 g; Uova=2 pz; Confettura di albicocche|Marmellata=300 g; Limoni=1 pz
- Impasta farina, burro freddo, zucchero, uova e scorza di limone e riposa in frigo 30 minuti.
- Stendi 2/3 della frolla nella tortiera e riempi con la marmellata.
- Fai le strisce con la frolla rimasta.
- Cuoci a 180° per 35 minuti.

Salame di cioccolato | dolci | 20 | 🍫 |
Biscotti secchi|Biscotti=200 g; Cioccolato fondente=150 g; Burro=100 g; Zucchero=80 g; Uova=1 pz; Cacao amaro=20 g
- Sciogli cioccolato e burro.
- Sbatti uovo e zucchero, aggiungi cacao e cioccolato fuso.
- Unisci i biscotti spezzettati e forma un salame con la carta forno.
- Lascia in frigo almeno 3 ore.

Torta al cioccolato | dolci | 45 | 🍫 |
Cioccolato fondente=200 g; Burro=100 g; Zucchero=120 g; Uova=3 pz; Farina 00=50 g
- Sciogli cioccolato e burro.
- Monta le uova con lo zucchero e aggiungi il cioccolato.
- Unisci la farina e versa in tortiera.
- Cuoci a 180° per 25 minuti: dentro deve restare morbida.

Mousse al cioccolato | dolci | 25 | 🍫 |
Cioccolato fondente=150 g; Uova=3 pz; Zucchero=20 g; Panna fresca=100 ml
- Sciogli il cioccolato e lascialo intiepidire.
- Unisci i tuorli, poi la panna montata.
- Incorpora delicatamente gli albumi montati a neve con lo zucchero.
- Lascia in frigo 3 ore.

Budino al cioccolato | dolci | 20 | 🍮 |
Latte=500 ml; Zucchero=80 g; Cacao amaro=30 g; Amido di mais|Maizena=40 g; Cioccolato fondente=50 g
- Mescola zucchero, cacao e amido, poi aggiungi il latte a filo.
- Cuoci mescolando finché si addensa.
- Sciogli il cioccolato nella crema.
- Versa negli stampini e lascia in frigo 3 ore.

Cheesecake ai frutti di bosco | dolci | 40 | 🍰 |
Biscotti secchi|Biscotti=150 g; Burro=70 g; Formaggio spalmabile|Philadelphia=300 g; Panna fresca=150 ml; Zucchero a velo|Zucchero=60 g; Colla di pesce=6 g; Frutti di bosco=150 g
- Trita i biscotti, mescolali al burro fuso e pressali sul fondo di una tortiera.
- Lavora il formaggio con lo zucchero, aggiungi la panna montata e la gelatina sciolta.
- Versa sulla base e lascia in frigo 4 ore.
- Decora con i frutti di bosco.

Affogato al caffè | dolci | 5 | ☕ |
Gelato=4 palline; Caffè=2 tazzine
- Metti due palline di gelato alla crema in ogni coppa.
- Versa sopra il caffè caldo appena fatto.

Torta allo yogurt | dolci | 50 | 🍰 |
Yogurt bianco|Yogurt=125 g; Farina 00=250 g; Zucchero=150 g; Uova=3 pz; Olio di semi=80 ml; Lievito per dolci=16 g
- Usa il vasetto di yogurt come misurino se vuoi.
- Monta uova e zucchero, aggiungi yogurt e olio.
- Unisci farina e lievito e versa in tortiera.
- Cuoci a 180° per 35-40 minuti.

Strudel di mele | dolci | 50 | 🍎 |
Pasta sfoglia=1 rotolo; Mele=3 pz; Uvetta=40 g; Pinoli=20 g; Zucchero=50 g; Cannella=q.b.; Pangrattato=30 g
- Taglia le mele a cubetti e mescolale con zucchero, cannella, uvetta e pinoli.
- Stendi la sfoglia e cospargi il centro di pangrattato.
- Distribuisci le mele e arrotola chiudendo i bordi.
- Cuoci a 200° per 30 minuti e spolvera di zucchero a velo.

Cappuccino e cornetto | colazione | 10 | ☕ |
Cornetti|Croissant=2 pz; Latte=300 ml; Caffè=2 tazzine; Cacao amaro|Cacao solubile=q.b.
- Prepara due caffè con la moka o la macchinetta.
- Scalda il latte e montalo con un frullino o scuotendolo in un barattolo.
- Versa il latte sul caffè, spolvera di cacao e servi con i cornetti caldi.

Overnight oats | colazione | 5 | 🥣 |
Fiocchi d'avena=80 g; Latte=200 ml; Yogurt greco=125 g; Miele=2 cucchiaini; Mirtilli|Frutti di bosco|Banane=100 g; Semi di chia=1 cucchiaio
- La sera mescola avena, latte, yogurt, semi di chia e miele in due barattoli.
- Lascia in frigo tutta la notte.
- Al mattino aggiungi la frutta e mangia freddo.

Pane, burro e marmellata | colazione | 5 | 🍞 |
Pane|Pane in cassetta|Fette biscottate=4 fette; Burro=20 g; Marmellata|Confettura di albicocche=4 cucchiai; Latte=300 ml
- Tosta leggermente il pane.
- Spalma burro e marmellata.
- Servi con latte o caffellatte.

Toast ricotta, miele e noci | colazione | 10 | 🍯 |
Pane integrale|Pane=4 fette; Ricotta=150 g; Miele=2 cucchiai; Noci=30 g
- Tosta il pane.
- Spalma la ricotta e aggiungi le noci spezzettate.
- Completa con un filo di miele.

Uova alla coque con mouillettes | colazione | 10 | 🥚 |
Uova=4 pz; Pane=4 fette; Burro=15 g; Sale=q.b.
- Immergi le uova in acqua bollente e cuocile 3 minuti e mezzo.
- Tosta il pane, imburralo e taglialo a bastoncini.
- Apri la cima delle uova, sala e intingi i bastoncini nel tuorlo.

Bowl di frutta, yogurt e cereali | colazione | 10 | 🍓 |
Yogurt bianco|Yogurt=250 g; Banane=1 pz; Kiwi=1 pz; Fragole=100 g; Muesli|Granola|Cereali=50 g; Miele=1 cucchiaino
- Dividi lo yogurt in due ciotole.
- Disponi sopra la frutta a fettine e i cereali.
- Completa con miele.

Penne alla vodka | primi | 25 | 🍝 | pc
Penne=180 g; Panna da cucina=150 ml; Passata di pomodoro|Concentrato di pomodoro=150 g; Vodka=30 ml; Prosciutto cotto|Pancetta=80 g; Cipolle=1/2 pz; Burro=15 g; Parmigiano Reggiano=q.b.
- Soffriggi la cipolla nel burro con il prosciutto a dadini.
- Sfuma con la vodka, aggiungi la passata e poi la panna.
- Cuoci le penne al dente e saltale nella salsa con il parmigiano.

Pasta alla genovese | primi | 120 | 🧅 | pc
Ziti|Mezze maniche|Rigatoni=180 g; Cipolle=600 g; Spezzatino|Manzo=250 g; Carote=1 pz; Sedano=1 pz; Vino bianco=100 ml; Olio extravergine di oliva=4 cucchiai; Parmigiano Reggiano=q.b.
- Affetta sottili le cipolle e trita carota e sedano.
- Rosola la carne nell'olio, aggiungi le verdure e copri.
- Cuoci a fuoco bassissimo per 2 ore, sfumando col vino, finché le cipolle diventano una crema.
- Condisci la pasta e servi con parmigiano.

Fettuccine burro e parmigiano | primi | 15 | 🧈 | pc
Fettuccine|Tagliatelle=200 g; Burro=50 g; Parmigiano Reggiano=60 g; Pepe=q.b.
- Cuoci le fettuccine in acqua salata.
- In una padella sciogli il burro con un mestolo d'acqua di cottura.
- Aggiungi la pasta e il parmigiano e mescola finché si forma una crema.

Pasta zucca e salsiccia | primi | 30 | 🎃 | pc
Mezze maniche|Penne|Fusilli=180 g; Zucca=300 g; Salsiccia=150 g; Cipolle=1/2 pz; Rosmarino=q.b.; Parmigiano Reggiano=q.b.; Olio extravergine di oliva=2 cucchiai
- Rosola la cipolla, aggiungi la salsiccia sbriciolata.
- Unisci la zucca a cubetti, il rosmarino e un po' d'acqua e cuoci 15 minuti.
- Salta la pasta nel condimento con parmigiano.

Pasta salmone e zucchine | primi | 25 | 🍣 | pc
Penne|Farfalle=180 g; Salmone affumicato|Salmone fresco=120 g; Zucchine=1 pz; Panna da cucina=80 ml; Cipolle=1/4 pz; Olio extravergine di oliva=2 cucchiai
- Rosola cipolla e zucchine a dadini.
- Aggiungi il salmone a pezzetti e la panna.
- Cuoci la pasta e saltala nel sugo.

Mezze maniche salsiccia e funghi | primi | 30 | 🍄 | pc
Mezze maniche|Rigatoni=180 g; Salsiccia=150 g; Funghi champignon|Funghi=200 g; Panna da cucina=80 ml; Aglio=1 spicchio; Prezzemolo=q.b.; Olio extravergine di oliva=2 cucchiai
- Rosola la salsiccia sbriciolata con olio e aglio.
- Aggiungi i funghi affettati e cuoci 10 minuti.
- Unisci la panna, poi salta la pasta e completa con prezzemolo.

Pasta zucchine e speck | primi | 20 | 🥓 | pc
Fusilli|Penne=180 g; Zucchine=2 pz; Speck=80 g; Cipolle=1/4 pz; Parmigiano Reggiano=q.b.; Olio extravergine di oliva=2 cucchiai
- Rosola lo speck a listarelle, poi aggiungi cipolla e zucchine a julienne.
- Cuoci 8 minuti.
- Salta la pasta con un po' d'acqua di cottura e parmigiano.

Paccheri pomodorini e burrata | primi | 20 | 🍅 | pc
Paccheri|Rigatoni=180 g; Pomodorini=300 g; Burrata=1 pz; Aglio=1 spicchio; Basilico=q.b.; Olio extravergine di oliva=3 cucchiai
- Cuoci i pomodorini tagliati a metà con olio e aglio per 10 minuti.
- Cuoci i paccheri e saltali nel sugo.
- Servi con la burrata al centro e basilico.

Tagliatelle ai funghi | primi | 25 | 🍄 | pc
Tagliatelle=200 g; Funghi champignon|Funghi porcini|Funghi=300 g; Aglio=1 spicchio; Prezzemolo=q.b.; Burro=20 g; Parmigiano Reggiano=q.b.; Olio extravergine di oliva=2 cucchiai
- Trifola i funghi con olio, burro e aglio per 10 minuti.
- Cuoci le tagliatelle e saltale con i funghi e un mestolo d'acqua di cottura.
- Completa con prezzemolo e parmigiano.

Pasta e lenticchie | primi | 40 | 🥣 | pc
Ditalini|Pasta mista=150 g; Lenticchie=150 g; Carote=1 pz; Sedano=1 pz; Cipolle=1/2 pz; Passata di pomodoro=100 g; Olio extravergine di oliva=3 cucchiai
- Soffriggi le verdure tritate, aggiungi lenticchie e passata e copri d'acqua.
- Cuoci 25 minuti.
- Aggiungi la pasta e cuocila nella minestra, allungando con acqua calda se serve.

Gnocchi burro e salvia | primi | 15 | 🧈 | pc
Gnocchi di patate|Gnocchi=500 g; Burro=50 g; Salvia=8 foglie; Parmigiano Reggiano=40 g
- Sciogli il burro in padella con la salvia finché è profumato.
- Cuoci gli gnocchi e scolali quando vengono a galla.
- Saltali nel burro e servi con parmigiano.

Ravioli burro e salvia | primi | 15 | 🥟 | pc
Ravioli|Tortelloni=250 g; Burro=40 g; Salvia=6 foglie; Parmigiano Reggiano=30 g
- Sciogli il burro con la salvia.
- Cuoci i ravioli secondo la confezione.
- Condiscili con il burro e il parmigiano.

Gnocchi al pesto | primi | 15 | 🌿 | pc
Gnocchi di patate|Gnocchi=500 g; Pesto alla genovese|Pesto=80 g; Pomodorini=8 pz; Parmigiano Reggiano=q.b.
- Cuoci gli gnocchi.
- Scolali e condiscili con il pesto allungato con poca acqua di cottura.
- Aggiungi pomodorini a pezzi e parmigiano.

Risotto al radicchio e gorgonzola | primi | 30 | 🍚 | pc
Riso Carnaroli|Riso=160 g; Radicchio=1 pz; Gorgonzola=60 g; Cipolle=1/2 pz; Vino rosso|Vino bianco=50 ml; Brodo|Dado=800 ml; Burro=15 g
- Soffriggi la cipolla nel burro, aggiungi il radicchio a striscioline.
- Tosta il riso, sfuma col vino e cuoci con il brodo.
- A fine cottura manteca con il gorgonzola.

Risotto zucchine e gamberi | primi | 35 | 🦐 | pc
Riso Carnaroli|Riso=160 g; Zucchine=2 pz; Gamberi=200 g; Cipolle=1/2 pz; Vino bianco=50 ml; Brodo|Dado|Brodo vegetale pronto=800 ml; Burro=15 g; Olio extravergine di oliva=2 cucchiai
- Rosola la cipolla, aggiungi le zucchine a dadini e il riso.
- Sfuma col vino e cuoci con il brodo.
- Negli ultimi 3 minuti aggiungi i gamberi sgusciati e manteca con il burro.

Risotto ai quattro formaggi | primi | 30 | 🧀 | pc
Riso Carnaroli|Riso=160 g; Gorgonzola=40 g; Fontina=40 g; Taleggio|Emmental=40 g; Parmigiano Reggiano=30 g; Cipolle=1/2 pz; Brodo|Dado=800 ml; Burro=15 g
- Soffriggi la cipolla nel burro e tosta il riso.
- Cuoci con il brodo caldo aggiunto poco alla volta.
- A fuoco spento manteca con tutti i formaggi a pezzetti.

Riso alla cantonese | primi | 30 | 🍚 | pc
Riso basmati|Riso=160 g; Uova=2 pz; Prosciutto cotto=80 g; Piselli surgelati|Piselli=100 g; Salsa di soia=2 cucchiai; Olio di semi=2 cucchiai
- Lessa il riso e lascialo raffreddare.
- Cuoci i piselli e strapazza le uova in padella.
- Salta il riso in padella ben calda con olio, piselli, prosciutto a dadini e uova.
- Condisci con salsa di soia.

Noodles con pollo e verdure | primi | 25 | 🍜 | pc
Noodles=200 g; Petto di pollo=200 g; Carote=1 pz; Zucchine=1 pz; Germogli di soia|Peperoni=100 g; Salsa di soia=3 cucchiai; Zenzero=q.b.; Olio di semi=2 cucchiai
- Cuoci i noodles secondo la confezione.
- Salta pollo e verdure a listarelle in padella molto calda.
- Aggiungi i noodles, la salsa di soia e lo zenzero e salta 2 minuti.

Lasagne al pesto | primi | 50 | 🌿 | pc
Lasagne=150 g; Pesto alla genovese|Pesto=150 g; Besciamella=400 ml; Patate=1 pz; Fagiolini=100 g; Parmigiano Reggiano=50 g
- Lessa patate a dadini e fagiolini.
- Mescola il pesto con la besciamella.
- Alterna in teglia sfoglia, crema al pesto, verdure e parmigiano.
- Cuoci a 180° per 30 minuti.

Pasta con melanzane e pesce spada | primi | 30 | 🐟 | pc
Penne|Paccheri=180 g; Pesce spada=200 g; Melanzane=1 pz; Pomodorini=10 pz; Menta|Basilico=q.b.; Aglio=1 spicchio; Olio extravergine di oliva=4 cucchiai
- Rosola le melanzane a cubetti nell'olio.
- Aggiungi aglio, pomodorini e il pesce spada a dadini e cuoci 5 minuti.
- Salta la pasta nel sugo e completa con menta.

Arrosto di vitello | carne | 80 | 🥩 | pc
Arrosto|Vitello=600 g; Rosmarino=q.b.; Salvia=q.b.; Aglio=2 spicchi; Vino bianco=100 ml; Brodo|Dado=200 ml; Olio extravergine di oliva=3 cucchiai; Sale=q.b.
- Lega la carne con rosmarino, salvia e aglio.
- Rosolala in casseruola su tutti i lati.
- Sfuma col vino, aggiungi il brodo e cuoci coperto un'ora girandola.
- Lascia riposare, affetta e servi col fondo.

Pollo alla piastra con verdure grigliate | carne | 25 | 🍗 | pc
Petto di pollo=350 g; Zucchine=1 pz; Melanzane=1 pz; Peperoni=1 pz; Limoni=1/2 pz; Rosmarino=q.b.; Olio extravergine di oliva=3 cucchiai
- Marina il pollo con olio, limone e rosmarino 10 minuti.
- Griglia le verdure a fette sulla piastra.
- Cuoci il pollo 4 minuti per lato e servi tutto insieme.

Bocconcini di pollo ai funghi | carne | 30 | 🍄 | pc
Petto di pollo=350 g; Funghi champignon|Funghi=250 g; Farina 00=2 cucchiai; Panna da cucina=80 ml; Aglio=1 spicchio; Prezzemolo=q.b.; Olio extravergine di oliva=2 cucchiai
- Taglia il pollo a cubetti e infarinalo.
- Rosolalo in padella, aggiungi aglio e funghi e cuoci 10 minuti.
- Unisci la panna e il prezzemolo.

Cordon bleu fatti in casa | carne | 30 | 🧀 | pc
Fettine di pollo|Petto di pollo=4 pz; Prosciutto cotto=4 fette; Sottilette|Fontina=4 pz; Uova=1 pz; Pangrattato=80 g; Olio di semi=200 ml
- Su metà di ogni fettina metti prosciutto e formaggio e richiudi a libro.
- Passa nell'uovo e nel pangrattato.
- Friggi in padella o cuoci in forno a 200° per 20 minuti.

Polpettone | carne | 70 | 🍖 | pc
Carne macinata|Macinato misto=400 g; Uova=1 pz; Pangrattato=50 g; Parmigiano Reggiano=40 g; Prosciutto cotto=80 g; Sottilette|Scamorza=60 g; Patate=3 pz; Olio extravergine di oliva=3 cucchiai
- Impasta carne, uovo, pangrattato e parmigiano.
- Stendi l'impasto, farcisci con prosciutto e formaggio e arrotola.
- Cuoci in forno a 180° per 50 minuti con le patate a spicchi intorno.

Braciole di maiale ai ferri | carne | 20 | 🥩 | pc
Braciole di maiale|Braciole=2 pz; Rosmarino=q.b.; Aglio=1 spicchio; Limoni=1/2 pz; Olio extravergine di oliva=2 cucchiai; Sale=q.b.
- Marina le braciole con olio, aglio e rosmarino.
- Cuocile sulla griglia ben calda 4-5 minuti per lato.
- Sala e servi con limone.

Costine al forno | carne | 90 | 🍖 | pc
Costine di maiale|Costine=800 g; Salsa barbecue=4 cucchiai; Paprika=1 cucchiaino; Miele=1 cucchiaio; Patate=3 pz; Sale=q.b.
- Massaggia le costine con paprika e sale e cuocile coperte con alluminio a 170° per un'ora.
- Spennellale con salsa barbecue e miele.
- Cuoci scoperte 20 minuti a 200° con le patate a spicchi.

Pollo impanato al forno | carne | 35 | 🍗 | pc
Petto di pollo=350 g; Pangrattato=70 g; Parmigiano Reggiano=30 g; Uova=1 pz; Paprika=q.b.; Olio extravergine di oliva=2 cucchiai
- Taglia il pollo a bocconcini o straccetti.
- Passalo nell'uovo e poi nel pangrattato con parmigiano e paprika.
- Cuoci in forno a 200° per 20 minuti con un filo d'olio.

Pollo alle mandorle | carne | 25 | 🥢 | pc
Petto di pollo=350 g; Mandorle=50 g; Salsa di soia=3 cucchiai; Cipolle=1/2 pz; Amido di mais|Farina 00=1 cucchiaio; Riso basmati|Riso=150 g; Olio di semi=2 cucchiai
- Infarina il pollo a cubetti con l'amido.
- Tosta le mandorle in padella e mettile da parte.
- Rosola cipolla e pollo, aggiungi salsa di soia e un po' d'acqua, poi le mandorle.
- Servi con riso basmati.

Fajitas di manzo | carne | 25 | 🌮 | c
Tortillas=4 pz; Fettine di manzo|Tagliata=300 g; Peperoni=2 pz; Cipolle=1 pz; Paprika=1 cucchiaino; Lime|Limoni=1 pz; Yogurt greco|Panna acida=100 g
- Taglia carne, peperoni e cipolla a listarelle.
- Salta le verdure in padella calda, poi aggiungi la carne con paprika e lime.
- Scalda le tortillas e farciscile, con yogurt o panna acida.

Wurstel e patate in padella | carne | 25 | 🌭 | pc
Wurstel=4 pz; Patate=3 pz; Cipolle=1/2 pz; Rosmarino=q.b.; Olio extravergine di oliva=3 cucchiai; Senape|Ketchup=q.b.
- Taglia le patate a cubetti e cuocile in padella con olio e rosmarino 15 minuti.
- Aggiungi cipolla e wurstel a rondelle e rosola 5 minuti.
- Servi con senape o ketchup.

Fesa di tacchino al limone | carne | 20 | 🍋 | pc
Fesa di tacchino|Petto di tacchino=350 g; Limoni=1 pz; Farina 00=2 cucchiai; Burro=20 g; Salvia=4 foglie
- Infarina le fettine di tacchino.
- Rosolale nel burro con la salvia.
- Sfuma con il succo di limone e lascia addensare.

Salmone in crosta di pistacchi | pesce | 25 | 🐟 | pc
Salmone fresco|Salmone=300 g; Pistacchi=50 g; Pangrattato=2 cucchiai; Limoni=1/2 pz; Olio extravergine di oliva=2 cucchiai
- Trita i pistacchi con il pangrattato e la scorza di limone.
- Spennella il salmone con olio e premi sopra la granella.
- Cuoci a 200° per 15 minuti.

Gamberi al curry con riso | pesce | 25 | 🍛 | pc
Gamberi|Mazzancolle=300 g; Curry=2 cucchiaini; Latte di cocco|Panna da cucina=200 ml; Cipolle=1/2 pz; Riso basmati|Riso=150 g; Olio di semi=2 cucchiai
- Cuoci il riso basmati.
- Rosola la cipolla, aggiungi il curry e il latte di cocco.
- Unisci i gamberi sgusciati e cuoci 4 minuti. Servi con il riso.

Spiedini di gamberi e zucchine | pesce | 20 | 🍢 | pc
Gamberi|Mazzancolle=300 g; Zucchine=1 pz; Pomodorini=8 pz; Limoni=1/2 pz; Prezzemolo=q.b.; Olio extravergine di oliva=2 cucchiai
- Infila sugli spiedini gamberi, rondelle di zucchina e pomodorini.
- Condisci con olio, limone e prezzemolo.
- Cuocili sulla piastra 3 minuti per lato.

Fritto misto di pesce | pesce | 30 | 🦐 | pc
Calamari=250 g; Gamberi=200 g; Alici|Acciughe=150 g; Farina 00|Semola=100 g; Olio di semi|Olio per friggere=600 ml; Limoni=1 pz; Sale=q.b.
- Pulisci il pesce e asciugalo bene.
- Infarinalo e scuoti l'eccesso.
- Friggi poco alla volta in olio caldo, scola, sala e servi con limone.

Trota al forno con patate | pesce | 40 | 🐟 | pc
Trota|Filetti di trota=2 pz; Patate=3 pz; Limoni=1 pz; Prezzemolo=q.b.; Aglio=1 spicchio; Olio extravergine di oliva=3 cucchiai
- Precuoci le patate a fette in forno 15 minuti.
- Aggiungi la trota condita con limone, aglio, prezzemolo e olio.
- Cuoci a 200° per altri 20 minuti.

Filetti di platessa impanati | pesce | 20 | 🐟 | pc
Platessa|Filetti di platessa=4 pz; Uova=1 pz; Pangrattato=80 g; Limoni=1 pz; Olio di semi=150 ml; Insalata=q.b.
- Passa i filetti nell'uovo e poi nel pangrattato.
- Dorali in padella con olio 2 minuti per lato.
- Servi con limone e insalata.

Salmone teriyaki con riso | pesce | 25 | 🍣 | pc
Salmone fresco|Salmone=300 g; Salsa di soia=4 cucchiai; Miele=1 cucchiaio; Zenzero=q.b.; Semi di sesamo=1 cucchiaio; Riso basmati|Riso=150 g
- Mescola soia, miele e zenzero.
- Cuoci il salmone in padella 3 minuti per lato, poi versa la salsa e fai glassare.
- Servi con riso e sesamo.

Sogliola alla mugnaia | pesce | 20 | 🐟 | pc
Sogliola|Filetti di sogliola=2 pz; Farina 00=3 cucchiai; Burro=40 g; Limoni=1 pz; Prezzemolo=q.b.
- Infarina le sogliole.
- Cuocile nel burro 3-4 minuti per lato.
- Togli il pesce, aggiungi al burro succo di limone e prezzemolo e versa sopra.

Sgombro al forno con pomodorini | pesce | 30 | 🐟 | pc
Sgombro=2 pz; Pomodorini=10 pz; Olive=30 g; Capperi=1 cucchiaio; Origano=q.b.; Olio extravergine di oliva=2 cucchiai
- Metti gli sgombri puliti in teglia.
- Aggiungi pomodorini, olive, capperi, origano e olio.
- Cuoci a 200° per 20 minuti.

Shakshuka | veg | 30 | 🍳 | pc
Uova=4 pz; Pomodori pelati=400 g; Peperoni=1 pz; Cipolle=1 pz; Paprika=1 cucchiaino; Cumino=q.b.; Pane=4 fette; Olio extravergine di oliva=2 cucchiai
- Rosola cipolla e peperone a listarelle con le spezie.
- Aggiungi i pelati e cuoci 10 minuti.
- Rompi le uova nel sugo, copri e cuoci 6 minuti. Servi con pane.

Frittata di spinaci e formaggio | veg | 20 | 🥬 | pc
Uova=4 pz; Spinaci|Spinaci surgelati=200 g; Parmigiano Reggiano=30 g; Scamorza|Mozzarella=60 g; Olio extravergine di oliva=1 cucchiaio
- Cuoci e strizza gli spinaci.
- Sbatti le uova con parmigiano, spinaci e formaggio a cubetti.
- Cuoci in padella a fuoco basso coperto e gira a metà.

Melanzane ripiene | veg | 50 | 🍆 | pc
Melanzane=2 pz; Pomodorini=8 pz; Mozzarella=100 g; Pangrattato=40 g; Parmigiano Reggiano=30 g; Basilico=q.b.; Olio extravergine di oliva=3 cucchiai
- Taglia le melanzane a metà e scava la polpa.
- Rosola la polpa a dadini con i pomodorini.
- Mescola con pangrattato, parmigiano e mozzarella e riempi le melanzane.
- Cuoci a 190° per 30 minuti.

Gateau di patate | veg | 60 | 🥔 | pc
Patate=700 g; Uova=1 pz; Parmigiano Reggiano=50 g; Prosciutto cotto|Salame=80 g; Provola|Scamorza|Mozzarella=100 g; Burro=30 g; Pangrattato=3 cucchiai; Latte=50 ml
- Lessa e schiaccia le patate, impastale con uovo, latte, burro e parmigiano.
- Metti metà in una teglia imburrata e cosparsa di pangrattato.
- Farcisci con salumi e formaggio, copri con le altre patate e pangrattato.
- Cuoci a 200° per 30 minuti.

Lenticchie in umido | veg | 45 | 🥣 | pc
Lenticchie=200 g; Passata di pomodoro=200 g; Cipolle=1/2 pz; Carote=1 pz; Sedano=1 pz; Alloro=1 foglia; Olio extravergine di oliva=3 cucchiai
- Soffriggi le verdure tritate.
- Aggiungi lenticchie, passata, alloro e acqua a coprire.
- Cuoci 35 minuti finché sono morbide e il sugo è denso.

Curry di ceci e spinaci | veg | 30 | 🍛 | pc
Ceci=400 g; Spinaci|Spinaci novelli=200 g; Latte di cocco|Panna da cucina=200 ml; Pomodori pelati=200 g; Cipolle=1 pz; Curry=2 cucchiaini; Riso basmati|Riso=150 g
- Cuoci il riso.
- Rosola la cipolla con il curry, aggiungi pelati e ceci e cuoci 10 minuti.
- Unisci il latte di cocco e gli spinaci e cuoci finché appassiscono.

Falafel con salsa allo yogurt | veg | 40 | 🧆 | pc
Ceci=400 g; Cipolle=1/2 pz; Aglio=1 spicchio; Prezzemolo=q.b.; Cumino=1 cucchiaino; Farina 00|Farina di ceci=3 cucchiai; Yogurt greco=150 g; Pita|Piadine=2 pz
- Frulla ceci scolati, cipolla, aglio, prezzemolo e cumino; aggiungi la farina.
- Forma delle palline e cuocile in forno a 200° per 20 minuti o friggile.
- Servi nella pita con yogurt salato e limone.

Sformato di zucchine | veg | 45 | 🥒 | pc
Zucchine=3 pz; Uova=2 pz; Ricotta=150 g; Parmigiano Reggiano=40 g; Pangrattato=3 cucchiai; Menta|Basilico=q.b.
- Grattugia le zucchine e strizzale.
- Mescola con uova, ricotta, parmigiano ed erbe.
- Versa in una teglia con pangrattato e cuoci a 180° per 30 minuti.

Insalata nizzarda | insalate | 20 | 🥗 | pc
Patate=2 pz; Fagiolini=150 g; Uova=2 pz; Tonno in scatola=160 g; Pomodori=2 pz; Olive nere=40 g; Acciughe sott'olio=4 pz; Olio extravergine di oliva=3 cucchiai
- Lessa patate e fagiolini, rassoda le uova.
- Taglia tutto e disponi nei piatti con pomodori, tonno, olive e acciughe.
- Condisci con olio e sale.

Insalata di patate | insalate | 30 | 🥔 | pc
Patate=4 pz; Cipolle rosse=1/2 pz; Prezzemolo=q.b.; Olio extravergine di oliva=3 cucchiai; Aceto=1 cucchiaio; Sale=q.b.
- Lessa le patate, sbucciale e tagliale a cubetti ancora tiepide.
- Aggiungi cipolla affettata sottile e prezzemolo.
- Condisci con olio, aceto e sale.

Finocchi e arance | insalate | 10 | 🍊 | pc
Finocchi=2 pz; Arance=2 pz; Olive nere=30 g; Olio extravergine di oliva=2 cucchiai; Sale=q.b.; Pepe=q.b.
- Affetta sottili i finocchi e pela a vivo le arance.
- Unisci le olive.
- Condisci con olio, sale e pepe.

Caesar salad | insalate | 25 | 🥗 | pc
Lattuga|Insalata=1 pz; Petto di pollo=250 g; Pane=2 fette; Parmigiano Reggiano=30 g; Maionese=3 cucchiai; Limoni=1/2 pz; Acciughe sott'olio=2 pz
- Cuoci il pollo alla piastra e taglialo a striscioline.
- Tosta il pane a cubetti in padella.
- Mescola maionese, limone, acciughe tritate e parmigiano per la salsa.
- Condisci la lattuga con salsa, pollo, crostini e scaglie di parmigiano.

Poke bowl al salmone | insalate | 30 | 🍣 | pc
Riso basmati|Riso=150 g; Salmone fresco|Salmone=200 g; Avocado=1 pz; Edamame|Mais in scatola=80 g; Cetrioli=1 pz; Salsa di soia=3 cucchiai; Semi di sesamo=1 cucchiaio
- Cuoci il riso e lascialo intiepidire.
- Taglia a cubetti salmone (abbattuto), avocado e cetriolo.
- Componi le ciotole con riso, salmone, verdure e edamame.
- Condisci con soia e sesamo.

Insalata di quinoa e verdure | insalate | 25 | 🥗 | p
Quinoa=150 g; Pomodorini=10 pz; Cetrioli=1 pz; Feta=100 g; Peperoni=1 pz; Limoni=1/2 pz; Olio extravergine di oliva=3 cucchiai
- Sciacqua e lessa la quinoa per 15 minuti, poi raffreddala.
- Taglia le verdure e la feta a cubetti.
- Mescola tutto con olio e limone.

Insalata di lenticchie e feta | insalate | 15 | 🥗 | p
Lenticchie=240 g; Feta=100 g; Pomodorini=8 pz; Cipolle rosse=1/4 pz; Prezzemolo=q.b.; Olio extravergine di oliva=3 cucchiai; Aceto=1 cucchiaio
- Usa lenticchie già cotte, sciacquate.
- Aggiungi pomodorini, cipolla, feta e prezzemolo.
- Condisci con olio, aceto e sale.

Zuppa di cipolle gratinata | zuppe | 60 | 🧅 | c
Cipolle=4 pz; Burro=30 g; Farina 00=1 cucchiaio; Brodo|Dado=800 ml; Vino bianco=100 ml; Pane=4 fette; Emmental|Gruyère=80 g
- Stufa le cipolle affettate nel burro per 30 minuti finché sono dorate.
- Aggiungi la farina, sfuma col vino e unisci il brodo; cuoci 15 minuti.
- Versa in ciotole da forno, copri con pane tostato e formaggio e gratina.

Passato di verdure | zuppe | 40 | 🥕 | c
Patate=2 pz; Carote=2 pz; Zucchine=2 pz; Porri|Cipolle=1 pz; Sedano=1 pz; Brodo|Dado|Brodo vegetale pronto=700 ml; Olio extravergine di oliva=2 cucchiai; Parmigiano Reggiano=q.b.
- Taglia le verdure a pezzi e cuocile nel brodo 25 minuti.
- Frulla tutto fino a una crema.
- Servi con olio a crudo e parmigiano.

Crema di funghi | zuppe | 35 | 🍄 | c
Funghi champignon|Funghi=400 g; Patate=1 pz; Cipolle=1/2 pz; Brodo|Dado=600 ml; Panna da cucina=80 ml; Prezzemolo=q.b.; Burro=20 g
- Rosola cipolla e funghi nel burro.
- Aggiungi patata a cubetti e brodo e cuoci 20 minuti.
- Frulla, aggiungi la panna e completa con prezzemolo.

Vellutata di carote e zenzero | zuppe | 30 | 🥕 | c
Carote=6 pz; Patate=1 pz; Cipolle=1/2 pz; Zenzero=q.b.; Brodo|Dado|Brodo vegetale pronto=600 ml; Olio extravergine di oliva=2 cucchiai
- Rosola la cipolla, aggiungi carote e patata a pezzi e lo zenzero.
- Copri con il brodo e cuoci 20 minuti.
- Frulla e servi con un filo d'olio.

Crema di piselli | zuppe | 25 | 🫛 | c
Piselli surgelati|Piselli=400 g; Patate=1 pz; Cipolle=1/2 pz; Brodo|Dado|Brodo vegetale pronto=600 ml; Menta=q.b.; Olio extravergine di oliva=2 cucchiai
- Rosola la cipolla, aggiungi piselli e patata a cubetti.
- Copri col brodo e cuoci 15 minuti.
- Frulla con qualche foglia di menta.

Gazpacho | zuppe | 15 | 🍅 | p
Pomodori=4 pz; Cetrioli=1 pz; Peperoni=1/2 pz; Cipolle rosse=1/4 pz; Aglio=1 spicchio; Pane=1 fetta; Olio extravergine di oliva=4 cucchiai; Aceto di vino rosso|Aceto=1 cucchiaio
- Taglia tutte le verdure a pezzi.
- Frulla con pane, olio, aceto, sale e un po' d'acqua fredda.
- Metti in frigo almeno un'ora e servi freddo.

Zuppa di farro e legumi | zuppe | 45 | 🌾 | pc
Farro=100 g; Fagioli borlotti|Fagioli=240 g; Ceci=120 g; Carote=1 pz; Sedano=1 pz; Cipolle=1/2 pz; Passata di pomodoro=100 g; Rosmarino=q.b.; Olio extravergine di oliva=3 cucchiai
- Soffriggi le verdure tritate con rosmarino.
- Aggiungi farro, legumi e passata e copri d'acqua.
- Cuoci 35 minuti e servi con olio crudo.

Caponata | contorni | 50 | 🍆 | pc
Melanzane=2 pz; Sedano=2 pz; Cipolle=1 pz; Pomodori pelati|Passata di pomodoro=200 g; Olive verdi=50 g; Capperi=1 cucchiaio; Aceto=3 cucchiai; Zucchero=1 cucchiaio; Olio extravergine di oliva=6 cucchiai
- Friggi o rosola le melanzane a cubetti.
- A parte stufa cipolla e sedano, aggiungi pomodoro, olive e capperi.
- Unisci le melanzane, aceto e zucchero e cuoci 10 minuti. Ottima fredda.

Zucca al forno | contorni | 35 | 🎃 | pc
Zucca=600 g; Rosmarino=q.b.; Aglio=1 spicchio; Olio extravergine di oliva=3 cucchiai; Sale=q.b.
- Taglia la zucca a fette lasciando la buccia.
- Condisci con olio, sale, aglio e rosmarino.
- Cuoci a 200° per 25-30 minuti.

Patate in padella | contorni | 30 | 🥔 | pc
Patate=4 pz; Cipolle=1/2 pz; Rosmarino=q.b.; Olio extravergine di oliva=4 cucchiai; Sale=q.b.
- Taglia le patate a cubetti.
- Cuocile in padella con olio coperte 10 minuti.
- Scopri, aggiungi cipolla e rosmarino e rosola finché sono croccanti.

Finocchi gratinati | contorni | 35 | 🥦 | pc
Finocchi=2 pz; Parmigiano Reggiano=40 g; Pangrattato=2 cucchiai; Burro=15 g; Sale=q.b.
- Taglia i finocchi a spicchi e lessali 8 minuti.
- Disponili in una pirofila con parmigiano, pangrattato e burro.
- Gratina a 200° per 15 minuti.

Fagioli all'uccelletto | contorni | 25 | 🫘 | pc
Fagioli cannellini|Fagioli=480 g; Pomodori pelati|Passata di pomodoro=200 g; Salvia=4 foglie; Aglio=2 spicchi; Olio extravergine di oliva=3 cucchiai
- Soffriggi aglio e salvia nell'olio.
- Aggiungi il pomodoro e cuoci 5 minuti.
- Unisci i fagioli e cuoci 15 minuti.

Asparagi burro e parmigiano | contorni | 20 | 🌱 | pc
Asparagi=500 g; Burro=30 g; Parmigiano Reggiano=40 g; Sale=q.b.
- Lessa gli asparagi in piedi per 8 minuti.
- Disponili nel piatto con burro fuso e parmigiano.
- Puoi passarli 5 minuti sotto il grill.

Carciofi trifolati | contorni | 30 | 🌿 | pc
Carciofi=4 pz; Aglio=1 spicchio; Prezzemolo=q.b.; Limoni=1 pz; Vino bianco=50 ml; Olio extravergine di oliva=3 cucchiai
- Pulisci i carciofi, tagliali a spicchi e mettili in acqua e limone.
- Cuocili in padella con olio e aglio, sfuma col vino e copri 15 minuti.
- Completa con prezzemolo.

Pizza in teglia patate e rosmarino | pizza | 180 | 🍕 | c
Farina 00|Farina per pizza=300 g; Lievito di birra secco|Lievito di birra=3 g; Patate=2 pz; Mozzarella per pizza|Mozzarella=150 g; Rosmarino=q.b.; Olio extravergine di oliva=3 cucchiai; Sale=q.b.
- Impasta farina, lievito, 190 ml d'acqua, olio e sale e lascia lievitare 2 ore.
- Stendi in teglia e copri con mozzarella e patate a fettine sottilissime.
- Condisci con olio, sale e rosmarino e cuoci a 230° per 20 minuti.

Focaccia ai pomodorini | pizza | 180 | 🫓 |
Farina 00=300 g; Lievito di birra secco|Lievito di birra=4 g; Pomodorini=15 pz; Origano=q.b.; Olio extravergine di oliva=50 ml; Sale grosso|Sale=q.b.
- Impasta farina, lievito, 200 ml d'acqua e metà olio e lascia lievitare 2 ore.
- Stendi in teglia oliata e premi i pomodorini tagliati a metà nell'impasto.
- Condisci con olio, sale e origano e cuoci a 220° per 20 minuti.

Tramezzini tonno e pomodoro | pizza | 10 | 🥪 | p
Pane per tramezzini|Pancarrè=6 fette; Tonno in scatola=160 g; Maionese=3 cucchiai; Pomodori=1 pz; Lattuga|Insalata=q.b.
- Mescola il tonno sgocciolato con la maionese.
- Farcisci il pane con la crema, fette di pomodoro e lattuga.
- Taglia a triangoli.

Wrap pollo e verdure | pizza | 20 | 🌯 | p
Tortillas|Piadine=2 pz; Petto di pollo=200 g; Insalata|Lattuga=q.b.; Pomodori=1 pz; Carote=1 pz; Yogurt greco|Maionese=3 cucchiai
- Cuoci il pollo alla piastra e taglialo a strisce.
- Scalda le tortillas e spalma la salsa.
- Farcisci con pollo e verdure e arrotola.

Tacos di carne | pizza | 25 | 🌮 | c
Tortillas=6 pz; Carne macinata=300 g; Cipolle=1/2 pz; Pomodori=1 pz; Insalata|Lattuga=q.b.; Emmental|Sottilette=60 g; Paprika=1 cucchiaino; Cumino=q.b.
- Rosola la cipolla e la carne con paprika e cumino.
- Scalda le tortillas.
- Farcisci con carne, pomodoro a dadini, insalata e formaggio.

Hot dog fatti in casa | pizza | 15 | 🌭 | c
Pane per hot dog|Panini=4 pz; Wurstel=4 pz; Cipolle=1/2 pz; Ketchup=q.b.; Senape=q.b.; Patatine=1 confezione
- Cuoci i wurstel in padella o in acqua bollente.
- Rosola la cipolla affettata.
- Componi i panini con wurstel, cipolla e salse; servi con patatine.

Torta salata zucchine e prosciutto | pizza | 45 | 🥧 | pc
Pasta sfoglia|Pasta brisé=1 rotolo; Zucchine=2 pz; Prosciutto cotto=100 g; Uova=2 pz; Ricotta|Panna da cucina=150 g; Parmigiano Reggiano=40 g
- Rosola le zucchine a rondelle.
- Mescola uova, ricotta, parmigiano, zucchine e prosciutto a dadini.
- Versa sulla sfoglia in tortiera e cuoci a 190° per 30 minuti.

Rustici wurstel e sfoglia | salati | 25 | 🥐 |
Pasta sfoglia=1 rotolo; Wurstel=4 pz; Uova=1 pz; Semi di sesamo=q.b.
- Taglia la sfoglia a strisce e arrotolale intorno ai wurstel tagliati a metà.
- Spennella con l'uovo e cospargi di sesamo.
- Cuoci a 200° per 15 minuti.

Polpettine di tonno | salati | 30 | 🐟 |
Tonno in scatola=240 g; Patate=2 pz; Uova=1 pz; Parmigiano Reggiano=30 g; Pangrattato=60 g; Prezzemolo=q.b.
- Lessa e schiaccia le patate.
- Impastale con tonno, uovo, parmigiano e prezzemolo.
- Forma palline, passale nel pangrattato e cuoci in forno a 200° per 20 minuti.

Supplì | salati | 60 | 🍙 |
Riso|Riso Originario=200 g; Passata di pomodoro=200 g; Carne macinata=100 g; Mozzarella=125 g; Uova=2 pz; Pangrattato=100 g; Olio di semi|Olio per friggere=500 ml
- Cuoci il riso nel sugo di pomodoro e carne come un risotto e lascialo raffreddare.
- Forma dei cilindri con un cubetto di mozzarella dentro.
- Passali nell'uovo e nel pangrattato e friggili.

Tzatziki con pita | salati | 15 | 🥒 |
Yogurt greco=250 g; Cetrioli=1 pz; Aglio=1 spicchio; Menta|Aneto=q.b.; Olio extravergine di oliva=1 cucchiaio; Pita|Piadine=2 pz
- Grattugia il cetriolo e strizzalo bene.
- Mescolalo allo yogurt con aglio tritato, menta, olio e sale.
- Servi con pita tostata a triangoli.

Bruschette stracchino e pomodorini | salati | 10 | 🍞 |
Pane casereccio|Pane=4 fette; Stracchino|Crescenza=120 g; Pomodorini=8 pz; Rucola=q.b.; Olio extravergine di oliva=2 cucchiai
- Tosta il pane.
- Spalma lo stracchino.
- Aggiungi pomodorini, rucola e un filo d'olio.

Patatine fritte fatte in casa | salati | 30 | 🍟 |
Patate=4 pz; Olio di semi|Olio per friggere=700 ml; Sale=q.b.
- Taglia le patate a bastoncini e lasciale in acqua fredda 20 minuti.
- Asciugale benissimo.
- Friggile in olio caldo finché dorate, scola e sala.

Salatini di sfoglia | salati | 25 | 🥨 |
Pasta sfoglia=1 rotolo; Parmigiano Reggiano=40 g; Semi di sesamo|Semi di papavero=q.b.; Uova=1 pz
- Spennella la sfoglia con l'uovo e cospargi di parmigiano e semi.
- Taglia a strisce e attorcigliale.
- Cuoci a 200° per 12-15 minuti.

Pancake banana e avena | snackdolci | 15 | 🥞 |
Banane=1 pz; Uova=2 pz; Fiocchi d'avena=60 g; Lievito per dolci=3 g; Miele|Sciroppo d'acero=q.b.
- Frulla banana, uova, avena e lievito.
- Cuoci piccoli pancake in padella antiaderente.
- Servi con miele o sciroppo.

Toast con crema di nocciole e banana | snackdolci | 5 | 🍌 |
Pane in cassetta|Pancarrè=4 fette; Crema di nocciole=3 cucchiai; Banane=1 pz
- Tosta il pane.
- Spalma la crema di nocciole.
- Aggiungi la banana a rondelle.

Spiedini di frutta e cioccolato | snackdolci | 15 | 🍓 |
Fragole=150 g; Banane=1 pz; Kiwi=1 pz; Ananas|Mele=150 g; Cioccolato fondente=80 g
- Taglia la frutta a pezzi e infilala sugli spiedini.
- Sciogli il cioccolato a bagnomaria.
- Fai colare il cioccolato sugli spiedini e lascia rapprendere.

Cookies all'avena | snackdolci | 30 | 🍪 |
Fiocchi d'avena=120 g; Farina 00=80 g; Burro=80 g; Zucchero di canna|Zucchero=70 g; Uova=1 pz; Uvetta|Gocce di cioccolato=50 g; Lievito per dolci=4 g
- Lavora burro e zucchero, aggiungi l'uovo.
- Unisci avena, farina, lievito e uvetta.
- Forma i biscotti e cuoci a 180° per 12-14 minuti.

Milkshake alla fragola | snackdolci | 5 | 🥤 |
Fragole=200 g; Gelato=2 palline; Latte=250 ml; Zucchero=1 cucchiaino
- Lava le fragole.
- Frulla con gelato, latte e zucchero.
- Servi subito.

Yogurt con miele e noci | snackdolci | 5 | 🍯 |
Yogurt greco=300 g; Miele=2 cucchiai; Noci=40 g
- Dividi lo yogurt in due coppe.
- Aggiungi le noci spezzettate e il miele.

Torta caprese | dolci | 60 | 🍫 |
Cioccolato fondente=150 g; Mandorle|Farina di mandorle=150 g; Burro=120 g; Zucchero=120 g; Uova=3 pz; Zucchero a velo=q.b.
- Sciogli cioccolato e burro.
- Monta i tuorli con lo zucchero, aggiungi cioccolato e mandorle tritate.
- Incorpora gli albumi montati, versa in tortiera e cuoci a 170° per 40 minuti.

Torta paradiso | dolci | 55 | 🍰 |
Burro=150 g; Zucchero a velo=150 g; Uova=3 pz; Farina 00=80 g; Fecola di patate|Amido di mais=80 g; Lievito per dolci=8 g; Limoni=1 pz
- Monta il burro morbido con lo zucchero a velo.
- Aggiungi le uova una alla volta e la scorza di limone.
- Unisci farina, fecola e lievito e cuoci a 170° per 40 minuti.

Crème caramel | dolci | 60 | 🍮 |
Latte=500 ml; Uova=3 pz; Zucchero=120 g; Vaniglia|Vanillina=q.b.
- Prepara il caramello con 60 g di zucchero e versalo negli stampini.
- Sbatti uova e zucchero rimasto, aggiungi il latte caldo con la vaniglia.
- Versa negli stampini e cuoci a bagnomaria a 160° per 45 minuti. Raffredda in frigo.

Torta di carote | dolci | 60 | 🥕 |
Carote=250 g; Farina 00=200 g; Zucchero=150 g; Uova=3 pz; Olio di semi=100 ml; Mandorle=50 g; Lievito per dolci=16 g
- Grattugia finemente le carote.
- Monta uova e zucchero, aggiungi olio, carote e mandorle tritate.
- Unisci farina e lievito e cuoci a 180° per 45 minuti.

Brownies | dolci | 40 | 🍫 |
Cioccolato fondente=200 g; Burro=120 g; Zucchero=150 g; Uova=3 pz; Farina 00=80 g; Noci=60 g
- Sciogli cioccolato e burro.
- Aggiungi zucchero, uova, farina e noci tritate.
- Versa in una teglia quadrata e cuoci a 180° per 25 minuti. Taglia a quadrotti.

Pere al vino rosso | dolci | 40 | 🍐 |
Pere=4 pz; Vino rosso=500 ml; Zucchero=100 g; Cannella=1 pz; Chiodi di garofano=3 pz
- Sbuccia le pere lasciando il picciolo.
- Cuocile nel vino con zucchero e spezie per 30 minuti girandole.
- Fai addensare il vino e servilo sopra le pere.

Sbriciolata ricotta e cioccolato | dolci | 55 | 🥧 |
Farina 00=250 g; Zucchero=150 g; Burro=100 g; Uova=1 pz; Ricotta=400 g; Gocce di cioccolato=80 g; Lievito per dolci=8 g
- Sbriciola con le dita farina, metà zucchero, burro, uovo e lievito.
- Metti metà delle briciole in tortiera, copri con ricotta, zucchero rimasto e gocce di cioccolato.
- Copri con le altre briciole e cuoci a 180° per 40 minuti.

Tiramisù alle fragole | dolci | 30 | 🍓 |
Savoiardi=150 g; Mascarpone=250 g; Panna fresca=150 ml; Fragole=300 g; Zucchero=60 g; Succo d'arancia|Succo di frutta=150 ml
- Frulla metà fragole con il succo per la bagna.
- Monta panna, mascarpone e zucchero.
- Alterna savoiardi bagnati, crema e fragole a fettine. Lascia in frigo 3 ore.

Gelato alla banana veloce | dolci | 10 | 🍨 |
Banane=3 pz; Cacao amaro|Crema di nocciole=1 cucchiaio; Latte=2 cucchiai
- Congela le banane a rondelle per almeno 3 ore.
- Frullale con latte e cacao fino a una crema.
- Servi subito come un gelato soft.

Coppa mascarpone e frutti di bosco | dolci | 15 | 🫐 |
Mascarpone=200 g; Panna fresca=100 ml; Zucchero a velo=40 g; Frutti di bosco=200 g; Biscotti secchi|Biscotti=60 g
- Monta mascarpone, panna e zucchero a velo.
- Nei bicchieri alterna biscotti sbriciolati, crema e frutti di bosco.
- Lascia in frigo 30 minuti.

Torta della nonna | dolci | 70 | 🥧 |
Farina 00=300 g; Burro=150 g; Zucchero=200 g; Uova=4 pz; Latte=500 ml; Amido di mais|Maizena=40 g; Pinoli=30 g; Limoni=1 pz
- Prepara la frolla con farina, burro, 120 g di zucchero, 2 uova e scorza di limone; riposa 30 minuti.
- Cuoci la crema: latte, 2 tuorli, zucchero rimasto e amido finché si addensa.
- Fodera la tortiera con frolla, versa la crema, copri con altra frolla e pinoli.
- Cuoci a 180° per 45 minuti.

Patatine in friggitrice ad aria | contorni | 25 | 🍟 | pc | af
Patate=3 pz; Olio extravergine di oliva=1 cucchiaio; Paprika=q.b.; Sale=q.b.
- Taglia le patate a bastoncini, sciacquale e asciugale benissimo.
- Condiscile con olio e paprika.
- Cuoci a 200° per 18-20 minuti scuotendo il cestello a metà. Sala alla fine.

Patate dolci a spicchi | contorni | 25 | 🍠 | pc | af
Patate dolci=2 pz; Olio extravergine di oliva=1 cucchiaio; Paprika affumicata|Paprika=1 cucchiaino; Rosmarino=q.b.; Sale=q.b.
- Taglia le patate dolci a spicchi con la buccia.
- Condisci con olio, paprika e rosmarino.
- Cuoci a 190° per 18 minuti girandole a metà.

Patate schiacciate croccanti | contorni | 35 | 🥔 | pc | af tt
Patate novelle|Patate=500 g; Aglio=1 spicchio; Parmigiano Reggiano=30 g; Rosmarino=q.b.; Olio extravergine di oliva=2 cucchiai; Sale=q.b.
- Lessa le patatine con la buccia per 15 minuti.
- Schiacciale con il fondo di un bicchiere.
- Condisci con olio, aglio, rosmarino e parmigiano.
- Cuoci in friggitrice a 200° per 15 minuti finché i bordi sono croccanti.

Patate hasselback | contorni | 40 | 🥔 | pc | af tt
Patate=4 pz; Burro=30 g; Aglio=1 spicchio; Parmigiano Reggiano=20 g; Rosmarino=q.b.; Sale=q.b.
- Incidi le patate a fettine sottili senza arrivare in fondo (aiutati con due bacchette ai lati).
- Spennellale con burro fuso all'aglio e sale.
- Cuoci a 180° per 30-35 minuti, spennellando ancora a metà, e completa con parmigiano.

Ali di pollo croccanti | carne | 30 | 🍗 | pc | af
Ali di pollo=800 g; Paprika=1 cucchiaino; Aglio in polvere|Aglio=q.b.; Lievito per dolci=1 cucchiaino; Olio extravergine di oliva=1 cucchiaio; Salsa barbecue|Miele=q.b.
- Asciuga bene le ali e mescolale con spezie, sale e un cucchiaino di lievito (le rende croccanti).
- Cuoci a 200° per 25 minuti girandole a metà.
- Servile così o spennellate di salsa barbecue.

Cosce di pollo alla paprika | carne | 30 | 🍗 | pc | af
Sovracosce di pollo|Cosce di pollo=4 pz; Paprika affumicata|Paprika=1 cucchiaino; Aglio=1 spicchio; Limoni=1/2 pz; Olio extravergine di oliva=1 cucchiaio; Sale=q.b.
- Marina il pollo con olio, paprika, aglio, limone e sale.
- Cuoci a 190° per 25 minuti, pelle verso l'alto, girando a metà.
- Lascia riposare 2 minuti prima di servire.

Nuggets di pollo fatti in casa | carne | 25 | 🍗 | pc | af
Petto di pollo=350 g; Uova=1 pz; Pangrattato=60 g; Corn flakes=40 g; Paprika=q.b.; Sale=q.b.; Ketchup|Maionese=q.b.
- Taglia il pollo a bocconcini e passali nell'uovo.
- Impanali con pangrattato e corn flakes tritati con paprika e sale.
- Spruzza poco olio e cuoci a 200° per 12 minuti girandoli a metà.

Pollo popcorn | carne | 25 | 🍿 | pc | af tt
Petto di pollo=300 g; Yogurt bianco|Latte=125 g; Farina 00=50 g; Pangrattato=50 g; Paprika=1 cucchiaino; Aglio in polvere|Aglio=q.b.; Sale=q.b.
- Taglia il pollo a cubetti piccoli e lascialo 10 minuti nello yogurt.
- Passalo nel mix di farina, pangrattato e spezie.
- Cuoci a 200° per 10-12 minuti scuotendo il cestello.

Cotolette in friggitrice | carne | 20 | 🍗 | pc | af
Fettine di pollo|Petto di pollo|Fettine di vitello=4 pz; Uova=1 pz; Pangrattato=80 g; Parmigiano Reggiano=20 g; Olio extravergine di oliva=1 cucchiaio; Limoni=1/2 pz
- Passa le fettine nell'uovo e poi nel pangrattato con parmigiano.
- Spennella con poco olio.
- Cuoci a 200° per 10-12 minuti girandole a metà. Servi con limone.

Polpette in friggitrice | carne | 25 | 🧆 | pc | af
Carne macinata|Macinato misto=300 g; Uova=1 pz; Pangrattato=40 g; Parmigiano Reggiano=30 g; Prezzemolo=q.b.; Sale=q.b.
- Impasta tutti gli ingredienti e forma delle polpette.
- Disponile nel cestello senza sovrapporle.
- Cuoci a 190° per 12-14 minuti girandole a metà.

Hamburger in friggitrice | carne | 15 | 🍔 | pc | af
Hamburger|Hamburger di manzo=2 pz; Panini per hamburger=2 pz; Sottilette=2 pz; Insalata|Lattuga=q.b.; Pomodori=1 pz; Ketchup|Maionese=q.b.
- Cuoci gli hamburger a 190° per 10 minuti girandoli a metà.
- Aggiungi la sottiletta sopra e cuoci ancora 1 minuto.
- Scalda i panini 2 minuti e componi con insalata e pomodoro.

Salsiccia e patate in friggitrice | carne | 30 | 🌭 | pc | af
Salsiccia=4 pz; Patate=3 pz; Rosmarino=q.b.; Olio extravergine di oliva=1 cucchiaio; Sale=q.b.
- Taglia le patate a cubetti e condiscile con olio, sale e rosmarino.
- Cuoci a 200° per 10 minuti.
- Aggiungi le salsicce bucherellate e cuoci altri 15 minuti mescolando a metà.

Spiedini di pollo e peperoni | carne | 25 | 🍢 | pc | af
Petto di pollo=300 g; Peperoni=1 pz; Cipolle rosse=1/2 pz; Paprika=q.b.; Olio extravergine di oliva=1 cucchiaio; Limoni=1/2 pz
- Taglia pollo e verdure a cubetti e infilali sugli spiedini corti.
- Condisci con olio, limone, paprika e sale.
- Cuoci a 190° per 14 minuti girandoli a metà.

Salmone soia e miele in friggitrice | pesce | 15 | 🍣 | pc | af
Salmone fresco|Salmone=300 g; Salsa di soia=2 cucchiai; Miele=1 cucchiaio; Aglio=1 spicchio; Semi di sesamo=q.b.
- Mescola soia, miele e aglio grattugiato e spennella il salmone.
- Cuoci a 200° per 8-10 minuti.
- Completa con sesamo e servi con riso o verdure.

Gamberi impanati croccanti | pesce | 20 | 🍤 | pc | af
Gamberi|Mazzancolle=300 g; Uova=1 pz; Pangrattato=60 g; Paprika=q.b.; Limoni=1/2 pz; Maionese=q.b.
- Sguscia i gamberi lasciando la coda.
- Passali nell'uovo e nel pangrattato con paprika.
- Cuoci a 200° per 8 minuti girandoli a metà. Servi con maionese al limone.

Calamari croccanti ad aria | pesce | 20 | 🦑 | pc | af
Calamari=400 g; Semola|Farina 00=60 g; Pangrattato=30 g; Olio extravergine di oliva=1 cucchiaio; Limoni=1 pz; Sale=q.b.
- Taglia i calamari ad anelli e asciugali bene.
- Passali in semola e pangrattato e spruzza poco olio.
- Cuoci a 200° per 8-10 minuti scuotendo il cestello. Sala e servi col limone.

Bastoncini di merluzzo fatti in casa | pesce | 20 | 🐟 | pc | af
Filetti di merluzzo|Merluzzo=350 g; Uova=1 pz; Pangrattato=70 g; Prezzemolo=q.b.; Limoni=1/2 pz; Sale=q.b.
- Taglia il merluzzo a bastoncini.
- Passali nell'uovo e nel pangrattato con prezzemolo.
- Cuoci a 200° per 10 minuti girandoli a metà.

Alici croccanti | pesce | 20 | 🐟 | pc | af
Alici|Acciughe=400 g; Pangrattato=60 g; Pecorino=20 g; Prezzemolo=q.b.; Limoni=1/2 pz
- Apri le alici a libro e togli la lisca.
- Impanale con pangrattato, pecorino e prezzemolo.
- Cuoci a 190° per 8 minuti e servi con limone.

Filetti di merluzzo alle erbe | pesce | 20 | 🐟 | pc | af
Filetti di merluzzo|Merluzzo=350 g; Pangrattato=40 g; Prezzemolo=q.b.; Aglio=1 spicchio; Limoni=1/2 pz; Olio extravergine di oliva=1 cucchiaio
- Mescola pangrattato, prezzemolo, aglio tritato, scorza di limone e olio.
- Copri i filetti con la panatura.
- Cuoci a 190° per 10-12 minuti.

Verdure miste croccanti | contorni | 20 | 🫑 | pc | af
Zucchine=1 pz; Peperoni=1 pz; Melanzane=1 pz; Cipolle rosse=1/2 pz; Olio extravergine di oliva=1 cucchiaio; Origano=q.b.; Sale=q.b.
- Taglia le verdure a pezzi simili.
- Condiscile con olio, origano e sale.
- Cuoci a 200° per 15 minuti mescolando a metà.

Cavolfiore croccante alla paprika | contorni | 25 | 🥦 | pc | af
Cavolfiore=1 pz; Paprika affumicata|Paprika=1 cucchiaino; Parmigiano Reggiano=20 g; Olio extravergine di oliva=1 cucchiaio; Sale=q.b.
- Dividi il cavolfiore in cimette.
- Condisci con olio, paprika, sale e parmigiano.
- Cuoci a 190° per 18 minuti scuotendo a metà.

Broccoli croccanti al parmigiano | contorni | 15 | 🥦 | pc | af
Broccoli=400 g; Parmigiano Reggiano=30 g; Aglio=1 spicchio; Olio extravergine di oliva=1 cucchiaio; Sale=q.b.
- Dividi i broccoli in cimette piccole.
- Condisci con olio, aglio tritato e sale.
- Cuoci a 190° per 10 minuti, aggiungi parmigiano e cuoci altri 2 minuti.

Cavolini di Bruxelles croccanti | contorni | 20 | 🥬 | pc | af tt
Cavolini di Bruxelles=400 g; Olio extravergine di oliva=1 cucchiaio; Aceto balsamico|Glassa di aceto balsamico=q.b.; Miele=1 cucchiaino; Sale=q.b.
- Taglia i cavolini a metà.
- Condiscili con olio e sale.
- Cuoci a 190° per 15 minuti e completa con glassa balsamica e miele.

Chips di zucchine | salati | 20 | 🥒 | | af
Zucchine=2 pz; Parmigiano Reggiano=30 g; Pangrattato=30 g; Olio extravergine di oliva=1 cucchiaio; Sale=q.b.
- Taglia le zucchine a rondelle sottili e asciugale.
- Condiscile con olio e passale in pangrattato e parmigiano.
- Cuoci a 190° per 12 minuti in un solo strato.

Melanzane impanate | contorni | 25 | 🍆 | pc | af
Melanzane=1 pz; Uova=1 pz; Pangrattato=70 g; Parmigiano Reggiano=20 g; Origano=q.b.; Sale=q.b.
- Affetta la melanzana a rondelle di mezzo centimetro.
- Passale nell'uovo e nel pangrattato con parmigiano e origano.
- Cuoci a 190° per 12-14 minuti girandole a metà.

Ceci croccanti speziati | salati | 20 | 🫘 | | af
Ceci=240 g; Paprika=1 cucchiaino; Cumino=q.b.; Olio extravergine di oliva=1 cucchiaio; Sale=q.b.
- Scola, sciacqua e asciuga benissimo i ceci.
- Condiscili con olio, spezie e sale.
- Cuoci a 200° per 15 minuti scuotendo spesso. Si induriscono raffreddando.

Chips di cavolo nero | salati | 15 | 🥬 | | af tt
Cavolo nero=200 g; Olio extravergine di oliva=1 cucchiaio; Parmigiano Reggiano|Paprika=q.b.; Sale=q.b.
- Elimina la costa centrale e spezza le foglie.
- Massaggiale con olio e sale.
- Cuoci a 160° per 6-8 minuti finché sono croccanti, con parmigiano o paprika.

Mozzarella sticks | salati | 20 | 🧀 | | af
Mozzarella per pizza|Mozzarella=200 g; Uova=1 pz; Pangrattato=80 g; Farina 00=30 g; Origano=q.b.; Passata di pomodoro=q.b.
- Taglia la mozzarella ben asciutta a bastoncini e congelali 30 minuti.
- Passali in farina, uovo e pangrattato due volte.
- Cuoci a 200° per 6-7 minuti. Servi con passata calda all'origano.

Anelli di cipolla | salati | 25 | 🧅 | | af
Cipolle bianche|Cipolle=2 pz; Uova=1 pz; Farina 00=40 g; Pangrattato=80 g; Paprika=q.b.; Sale=q.b.
- Taglia le cipolle ad anelli spessi e separali.
- Passali in farina, uovo e pangrattato con paprika.
- Cuoci a 200° per 10 minuti girandoli a metà.

Funghi ripieni | salati | 25 | 🍄 | | af
Funghi champignon=12 pz; Pangrattato=40 g; Parmigiano Reggiano=30 g; Aglio=1 spicchio; Prezzemolo=q.b.; Olio extravergine di oliva=1 cucchiaio
- Togli i gambi ai funghi e tritali con aglio e prezzemolo.
- Mescola con pangrattato, parmigiano e olio e riempi le cappelle.
- Cuoci a 180° per 12 minuti.

Crocchette di patate ad aria | salati | 40 | 🥔 | | af
Patate=500 g; Uova=1 pz; Parmigiano Reggiano=40 g; Pangrattato=70 g; Noce moscata=q.b.; Sale=q.b.
- Lessa e schiaccia le patate, impastale con uovo, parmigiano e noce moscata.
- Forma le crocchette e passale nel pangrattato.
- Spruzza poco olio e cuoci a 200° per 15 minuti girandole a metà.

Falafel in friggitrice | veg | 30 | 🧆 | pc | af
Ceci=400 g; Cipolle=1/2 pz; Aglio=1 spicchio; Prezzemolo=q.b.; Cumino=1 cucchiaino; Farina di ceci|Farina 00=3 cucchiai; Yogurt greco=150 g
- Frulla ceci, cipolla, aglio, prezzemolo e cumino; aggiungi la farina.
- Forma delle palline leggermente schiacciate e spennellale d'olio.
- Cuoci a 190° per 14 minuti. Servi con yogurt salato al limone.

Tofu croccante | veg | 25 | 🥢 | pc | af
Tofu=250 g; Salsa di soia=2 cucchiai; Amido di mais|Maizena=1 cucchiaio; Paprika=q.b.; Riso basmati|Riso=150 g
- Strizza il tofu, tagliatelo a cubetti e marinalo nella soia 10 minuti.
- Passalo nell'amido con la paprika.
- Cuoci a 200° per 15 minuti scuotendo. Servi con riso.

Frittata in friggitrice | veg | 20 | 🍳 | pc | af
Uova=4 pz; Zucchine|Spinaci=1 pz; Parmigiano Reggiano=30 g; Latte=2 cucchiai; Sale=q.b.
- Sbatti le uova con latte, parmigiano, sale e la verdura tagliata fine.
- Versa in una teglietta che entra nel cestello, unta o con carta forno.
- Cuoci a 170° per 14-16 minuti.

Uova sode perfette | veg | 15 | 🥚 | pc | af
Uova=4 pz; Sale=q.b.; Pepe=q.b.
- Metti le uova direttamente nel cestello.
- Cuoci a 150° per 13 minuti (11 per il tuorlo morbido).
- Raffreddale subito in acqua e ghiaccio e sgusciale.

Gnocchi croccanti | primi | 20 | 🥔 | pc | af tt
Gnocchi di patate|Gnocchi=500 g; Olio extravergine di oliva=1 cucchiaio; Parmigiano Reggiano=30 g; Passata di pomodoro|Pesto=200 g; Basilico=q.b.
- Condisci gli gnocchi crudi con olio.
- Cuoci a 200° per 12-14 minuti scuotendo finché sono dorati.
- Servili con sugo caldo o pesto e parmigiano.

Pasta chips | salati | 25 | 🍝 | | af tt
Farfalle|Penne|Fusilli=150 g; Parmigiano Reggiano=30 g; Olio extravergine di oliva=1 cucchiaio; Paprika|Aglio in polvere=q.b.; Passata di pomodoro|Maionese=q.b.
- Cuoci la pasta molto al dente e scolala bene.
- Condiscila con olio, parmigiano e spezie.
- Cuoci a 200° per 10-12 minuti scuotendo. Servi con una salsa per intingere.

Corn ribs di mais | contorni | 25 | 🌽 | pc | af tt
Pannocchie|Mais=2 pz; Burro=20 g; Paprika=1 cucchiaino; Aglio=1 spicchio; Lime|Limoni=1/2 pz; Sale=q.b.
- Taglia le pannocchie lessate in quattro per il lungo (attenzione al coltello).
- Spennellale con burro fuso, aglio e paprika.
- Cuoci a 200° per 12 minuti: si arricciano come costine. Completa con lime.

Halloumi croccante con miele | salati | 10 | 🧀 | | af tt
Halloumi=200 g; Miele=1 cucchiaio; Peperoncino|Semi di sesamo=q.b.; Menta=q.b.
- Taglia l'halloumi a bastoncini.
- Cuoci a 200° per 8 minuti finché è dorato.
- Completa con miele, peperoncino e menta.

Brie al forno con miele e noci | salati | 15 | 🧀 | | af tt
Brie|Camembert=1 pz; Miele=2 cucchiai; Noci=30 g; Rosmarino=q.b.; Pane casereccio|Crackers=q.b.
- Incidi la crosta del brie a griglia e mettilo su carta forno.
- Aggiungi miele, noci e rosmarino.
- Cuoci a 180° per 10 minuti. Servi caldo con pane o crackers da intingere.

Mini pizze di pane | pizza | 15 | 🍕 | c | af
Pane casereccio|Pane=4 fette; Passata di pomodoro=100 g; Mozzarella per pizza|Mozzarella=125 g; Origano=q.b.; Basilico=q.b.
- Condisci le fette di pane con passata, sale e origano.
- Aggiungi la mozzarella a dadini.
- Cuoci a 190° per 6-8 minuti.

Panzerotti in friggitrice | pizza | 30 | 🥟 | c | af
Pasta per pizza|Base per pizza=1 confezione; Mozzarella=150 g; Passata di pomodoro=100 g; Origano=q.b.
- Stendi la pasta e ritaglia dei dischi.
- Farciscili con passata e mozzarella, chiudi a mezzaluna e sigilla bene.
- Spennella d'olio e cuoci a 180° per 12 minuti girandoli a metà.

Calzoncini di sfoglia prosciutto e formaggio | salati | 20 | 🥐 | | af
Pasta sfoglia=1 rotolo; Prosciutto cotto=80 g; Sottilette|Fontina=4 pz; Uova=1 pz
- Ritaglia la sfoglia in quadrati.
- Farcisci con prosciutto e formaggio e chiudi a triangolo.
- Spennella con l'uovo e cuoci a 180° per 10-12 minuti.

Toast croccante in friggitrice | pizza | 10 | 🥪 | pc | af
Pane in cassetta|Pancarrè=4 fette; Prosciutto cotto=80 g; Sottilette=4 pz; Burro=10 g
- Farcisci i toast e spennella l'esterno con poco burro.
- Fermali con uno stecchino perché non si aprano.
- Cuoci a 190° per 6 minuti girandoli a metà.

Carote al miele | contorni | 20 | 🥕 | pc | af
Carote=5 pz; Miele=1 cucchiaio; Olio extravergine di oliva=1 cucchiaio; Timo|Rosmarino=q.b.; Sale=q.b.
- Taglia le carote a bastoncini.
- Condiscile con olio, miele, sale e timo.
- Cuoci a 190° per 15 minuti mescolando a metà.

Churros con cioccolato | snackdolci | 30 | 🍩 | | af tt
Farina 00=150 g; Burro=40 g; Uova=1 pz; Zucchero=60 g; Cannella=1 cucchiaino; Cioccolato fondente=80 g; Panna da cucina|Latte=60 ml
- Porta a bollore 200 ml d'acqua con il burro, versa la farina e mescola finché si stacca.
- Fuori dal fuoco aggiungi l'uovo; metti in una sac à poche con bocchetta a stella.
- Forma i churros su carta forno, spruzza d'olio e cuoci a 190° per 10 minuti.
- Rotolali in zucchero e cannella e servili con cioccolato fuso nella panna.

Mele al forno con cannella | snackdolci | 20 | 🍎 | | af
Mele=2 pz; Zucchero di canna|Zucchero=1 cucchiaio; Cannella=q.b.; Burro=10 g; Noci=20 g; Yogurt greco|Gelato=q.b.
- Taglia le mele a metà e togli il torsolo.
- Riempi con zucchero, cannella, burro e noci.
- Cuoci a 180° per 15 minuti. Servi con yogurt o gelato.

Banane caramellate | snackdolci | 10 | 🍌 | | af
Banane=2 pz; Zucchero di canna|Zucchero=1 cucchiaio; Cannella=q.b.; Yogurt greco|Gelato=q.b.
- Taglia le banane a metà per il lungo.
- Cospargile di zucchero di canna e cannella.
- Cuoci a 200° per 6-7 minuti e servile con yogurt o gelato.

Cookie gigante | snackdolci | 20 | 🍪 | | af tt
Farina 00=100 g; Burro=50 g; Zucchero di canna|Zucchero=50 g; Uova=1 pz; Gocce di cioccolato=50 g; Lievito per dolci=2 g
- Lavora burro morbido e zucchero, aggiungi il tuorlo, poi farina, lievito e gocce.
- Stendi l'impasto in un unico disco su carta forno.
- Cuoci a 160° per 10-12 minuti: deve restare morbido al centro.

Tortino al cioccolato dal cuore morbido | dolci | 20 | 🍫 | | af
Cioccolato fondente=100 g; Burro=50 g; Uova=2 pz; Zucchero=40 g; Farina 00=20 g
- Sciogli cioccolato e burro.
- Sbatti uova e zucchero, aggiungi il cioccolato e la farina.
- Versa in 2 pirottini imburrati e cuoci a 180° per 8-9 minuti. Sforma subito.

Croissant ripieni al pistacchio | snackdolci | 10 | 🥐 | | af tt
Croissant|Cornetti=2 pz; Crema spalmabile al pistacchio=3 cucchiai; Pistacchi=20 g; Zucchero a velo=q.b.
- Scalda i croissant a 170° per 3 minuti.
- Aprili e farciscili con la crema al pistacchio.
- Completa con granella di pistacchi e zucchero a velo.

Baked oats al cioccolato | colazione | 20 | 🥣 | | af tt
Fiocchi d'avena=80 g; Banane=1 pz; Uova=1 pz; Latte=100 ml; Cacao amaro=1 cucchiaio; Lievito per dolci=3 g; Gocce di cioccolato=20 g
- Frulla avena, banana, uovo, latte, cacao e lievito.
- Versa in due cocotte e aggiungi le gocce di cioccolato.
- Cuoci a 170° per 12-14 minuti: diventa una torta morbida da colazione.

Pasta con la feta al forno | primi | 35 | 🧀 | pc | tt
Penne|Fusilli|Rigatoni=180 g; Feta=200 g; Pomodorini=400 g; Aglio=2 spicchi; Basilico=q.b.; Olio extravergine di oliva=4 cucchiai; Peperoncino=q.b.
- In una pirofila metti i pomodorini, l'aglio e il blocco di feta al centro con olio e peperoncino.
- Cuoci in forno a 200° per 30 minuti (o in friggitrice a 190° per 20).
- Schiaccia tutto per fare la crema, unisci la pasta al dente e il basilico.

Bowl di riso e salmone | pesce | 15 | 🍣 | pc | tt
Riso basmati|Riso=150 g; Salmone fresco|Salmone=250 g; Avocado=1 pz; Salsa di soia=2 cucchiai; Maionese=2 cucchiai; Sriracha|Peperoncino=q.b.; Alghe nori=4 fogli
- Cuoci il salmone (al forno o in friggitrice 10 minuti) e sbriciolalo sul riso caldo.
- Aggiungi soia, maionese e sriracha e scalda un minuto.
- Mescola, aggiungi l'avocado e mangia avvolgendo nelle alghe nori.

Insalata di cetrioli virale | insalate | 10 | 🥒 | pc | tt
Cetrioli=2 pz; Salsa di soia=2 cucchiai; Aceto di riso|Aceto=1 cucchiaio; Olio di sesamo|Olio di semi=1 cucchiaio; Aglio=1 spicchio; Semi di sesamo=1 cucchiaio; Peperoncino=q.b.; Zucchero=1 cucchiaino
- Affetta i cetrioli sottilissimi (anche con la mandolina).
- Mettili in un barattolo con tutti gli altri ingredienti.
- Chiudi e agita forte. Mangia subito.

Dalgona coffee | colazione | 10 | ☕ | | tt
Caffè solubile=2 cucchiai; Zucchero=2 cucchiai; Latte=400 ml
- Monta caffè solubile, zucchero e 2 cucchiai d'acqua calda con le fruste finché diventa una crema densa.
- Versa il latte freddo con ghiaccio in due bicchieri.
- Appoggia sopra la crema di caffè e mescola prima di bere.

Mini pancake cereal | colazione | 20 | 🥞 | | tt
Farina 00=100 g; Latte=130 ml; Uova=1 pz; Zucchero=15 g; Lievito per dolci=4 g; Burro=10 g; Sciroppo d'acero|Miele=q.b.; Frutti di bosco=q.b.
- Prepara una pastella da pancake.
- Con un biberon o un sacchetto forato fai tanti dischetti piccoli in padella imburrata.
- Girali dopo pochi secondi e servili in una ciotola come cereali, con sciroppo e frutta.

Cloud bread | colazione | 30 | ☁️ | | tt
Uova=3 pz; Formaggio spalmabile|Philadelphia=40 g; Lievito per dolci=2 g; Zucchero|Sale=q.b.
- Separa le uova e monta gli albumi a neve fermissima.
- Mescola i tuorli con il formaggio e incorporali delicatamente agli albumi con il lievito.
- Forma dei dischi su carta forno e cuoci a 150° per 25 minuti.

Wrap piegato in quattro | pizza | 10 | 🌯 | p | tt
Tortillas=2 pz; Prosciutto cotto=60 g; Sottilette|Mozzarella=2 pz; Pomodori=1 pz; Insalata=q.b.; Maionese=q.b.
- Fai un taglio dal centro della tortilla fino al bordo.
- Metti un ingrediente diverso in ogni quarto.
- Piega un quarto alla volta fino a formare un triangolo e tosta in padella 2 minuti per lato.

Smash burger | carne | 15 | 🍔 | pc | tt
Carne macinata|Macinato di manzo=300 g; Panini per hamburger=2 pz; Sottilette=4 pz; Cipolle=1/2 pz; Cetriolini=4 pz; Ketchup=q.b.; Senape=q.b.
- Forma 4 palline di carne.
- Su una padella rovente schiacciale fortissimo con una spatola, sala e cuoci 2 minuti.
- Girale, aggiungi la sottiletta e cuoci 1 minuto. Componi doppi nel panino con cipolla e cetriolini.

Smash tacos | carne | 20 | 🌮 | c | tt
Tortillas=4 pz; Carne macinata=250 g; Emmental|Sottilette=60 g; Insalata|Lattuga=q.b.; Pomodori=1 pz; Paprika=q.b.; Maionese=q.b.
- Spalma uno strato sottile di carne condita su ogni tortilla.
- Cuoci in padella dal lato della carne 3 minuti, gira e aggiungi il formaggio.
- Completa con insalata, pomodoro e salsa e piega a metà.

Marry me chicken | carne | 30 | 🍗 | pc | tt
Petto di pollo=350 g; Pomodori secchi=50 g; Panna da cucina=150 ml; Parmigiano Reggiano=30 g; Aglio=2 spicchi; Paprika=q.b.; Basilico=q.b.; Olio extravergine di oliva=2 cucchiai
- Rosola il pollo condito con paprika e mettilo da parte.
- Nella stessa padella soffriggi aglio e pomodori secchi, poi aggiungi panna e parmigiano.
- Rimetti il pollo e cuoci 8 minuti. Completa con basilico.

Uova alla feta croccante | colazione | 10 | 🍳 | | tt
Uova=2 pz; Feta=60 g; Pane integrale|Pane=2 fette; Avocado=1/2 pz; Peperoncino=q.b.
- Sbriciola la feta in padella e scaldala finché frigge.
- Rompi le uova al centro e cuoci coperto 3 minuti.
- Servi sul pane tostato con avocado e peperoncino.

Green goddess salad | insalate | 15 | 🥗 | p | tt
Cavolo cappuccio=300 g; Cetrioli=1 pz; Cipollotti=2 pz; Spinaci novelli|Spinaci=50 g; Basilico=q.b.; Limoni=1 pz; Olio extravergine di oliva=3 cucchiai; Parmigiano Reggiano=20 g; Noci=20 g
- Trita finissimi cavolo, cetriolo e cipollotti.
- Frulla spinaci, basilico, limone, olio, parmigiano e noci fino a una salsa.
- Mescola tutto e mangia con nachos o crackers.

Pasta piccante alla vodka | primi | 25 | 🌶️ | pc | tt
Rigatoni|Penne|Conchiglie=180 g; Concentrato di pomodoro=2 cucchiai; Panna da cucina=120 ml; Vodka=30 ml; Scalogno|Cipolle=1 pz; Peperoncino=q.b.; Parmigiano Reggiano=30 g; Burro=15 g
- Soffriggi lo scalogno nel burro con il peperoncino.
- Aggiungi il concentrato e tostalo, sfuma con la vodka e unisci la panna.
- Salta la pasta con parmigiano e acqua di cottura fino a una crema rosa.

Butter board | salati | 10 | 🧈 | | tt
Burro=100 g; Miele=1 cucchiaio; Sale grosso|Sale=q.b.; Limoni=1/2 pz; Erba cipollina|Rosmarino=q.b.; Pane casereccio|Baguette=q.b.
- Spalma il burro morbido su un tagliere.
- Decora con miele, scorza di limone, erbe e sale grosso.
- Servi con pane tostato da intingere.

Cioccolato Dubai | dolci | 30 | 🍫 | | tt
Cioccolato al latte|Cioccolato fondente=200 g; Pasta kataifi=60 g; Crema spalmabile al pistacchio=100 g; Burro=15 g
- Tosta il kataifi sminuzzato nel burro finché è dorato e mescolalo alla crema di pistacchio.
- Fai un guscio di cioccolato fuso in uno stampo da tavoletta e lascialo indurire in frigo.
- Riempi con il ripieno, copri con altro cioccolato e lascia in frigo un'ora.

Fragole e cioccolato in coppetta | snackdolci | 15 | 🍓 | | tt
Fragole=300 g; Cioccolato fondente|Cioccolato al latte=100 g; Panna fresca=50 ml
- Lava e taglia le fragole e mettile in una coppetta.
- Sciogli il cioccolato con la panna.
- Versalo sopra le fragole e lascia rapprendere 10 minuti in frigo.

Datteri snickers | snackdolci | 15 | 🌴 | | tt
Datteri=8 pz; Burro di arachidi=2 cucchiai; Arachidi=20 g; Cioccolato fondente=60 g; Sale=q.b.
- Apri i datteri e togli il nocciolo.
- Riempili con burro di arachidi e arachidi.
- Coprili di cioccolato fuso, un pizzico di sale e metti in frigo 20 minuti.

Yogurt bark ghiacciato | snackdolci | 10 | 🍓 | | tt
Yogurt greco=300 g; Miele=2 cucchiai; Frutti di bosco|Fragole=150 g; Cioccolato fondente=40 g
- Stendi lo yogurt mescolato al miele su carta forno.
- Aggiungi la frutta e il cioccolato a scaglie.
- Congela 2 ore e spezzalo a pezzi.

Pancake giapponesi soufflé | colazione | 30 | 🥞 | | tt
Uova=2 pz; Farina 00=40 g; Latte=30 ml; Zucchero=30 g; Lievito per dolci=2 g; Burro=10 g
- Mescola tuorli, latte, farina e lievito.
- Monta gli albumi con lo zucchero a neve ferma e incorporali.
- Fai alti mucchietti in padella imburrata a fuoco bassissimo, aggiungi un goccio d'acqua e copri 5 minuti per lato.

Sushi bake | pesce | 35 | 🍣 | pc | tt
Riso per sushi|Riso=200 g; Salmone fresco|Salmone=200 g; Bastoncini di surimi|Surimi=100 g; Formaggio spalmabile|Philadelphia=60 g; Maionese=2 cucchiai; Sriracha|Peperoncino=q.b.; Alghe nori=4 fogli; Aceto di riso|Aceto=2 cucchiai
- Cuoci il riso e condiscilo con aceto e un pizzico di zucchero.
- Mescola salmone sbriciolato e surimi con formaggio, maionese e sriracha.
- In una pirofila metti il riso e sopra il condimento; cuoci a 200° per 15 minuti.
- Mangia a cucchiaiate dentro i fogli di nori.

Onigiri al tonno | salati | 30 | 🍙 | p | tt
Riso per sushi|Riso=200 g; Tonno in scatola=80 g; Maionese=1 cucchiaio; Alghe nori=2 fogli; Sale=q.b.
- Cuoci il riso e lascialo intiepidire.
- Con le mani bagnate e salate forma dei triangoli con un cucchiaio di tonno e maionese al centro.
- Avvolgi la base con una striscia di nori.

Ramen veloce con uovo | primi | 15 | 🍜 | c | tt
Noodles|Ramen=2 pz; Uova=2 pz; Brodo|Dado=700 ml; Salsa di soia=2 cucchiai; Cipollotti=1 pz; Funghi champignon|Spinaci=80 g; Semi di sesamo=q.b.
- Cuoci le uova 6 minuti e mezzo, raffreddale e sgusciale.
- Porta a bollore il brodo con la soia e i funghi, cuoci i noodles 3 minuti.
- Servi con le uova tagliate a metà, cipollotto e sesamo.

Zuppa di lasagne | zuppe | 35 | 🍲 | c | tt
Lasagne=120 g; Carne macinata=200 g; Passata di pomodoro=400 g; Brodo|Dado=600 ml; Cipolle=1/2 pz; Aglio=1 spicchio; Ricotta=100 g; Mozzarella=100 g; Basilico=q.b.
- Rosola cipolla, aglio e carne, aggiungi passata e brodo.
- Spezza le lasagne e cuocile direttamente nella zuppa per 12 minuti.
- Servi con una cucchiaiata di ricotta, mozzarella a pezzetti e basilico.

Pasta alla crema di peperoni | primi | 30 | 🫑 | pc | tt
Fusilli|Penne=180 g; Peperoni rossi|Peperoni=2 pz; Formaggio spalmabile|Philadelphia=60 g; Aglio=1 spicchio; Parmigiano Reggiano=20 g; Basilico=q.b.
- Cuoci i peperoni a pezzi in padella o in friggitrice (200° per 15 minuti) con l'aglio.
- Frullali con formaggio spalmabile e parmigiano fino a una crema.
- Condisci la pasta con la crema e un po' d'acqua di cottura.

Pizza tortilla | pizza | 10 | 🍕 | c | tt
Tortillas=2 pz; Passata di pomodoro=80 g; Mozzarella per pizza|Mozzarella=100 g; Salame piccante|Salame=40 g; Origano=q.b.
- Condisci le tortillas con passata, mozzarella e salame.
- Cuoci in padella coperta 4-5 minuti o in friggitrice a 190° per 5 minuti.
- Taglia a spicchi.

Pizza salame piccante e miele | pizza | 20 | 🍕 | c | tt
Pasta per pizza|Base per pizza=1 confezione; Passata di pomodoro=150 g; Mozzarella per pizza|Mozzarella=150 g; Salame piccante|Salame=60 g; Miele=1 cucchiaio; Peperoncino=q.b.
- Stendi la pasta e condisci con passata e mozzarella.
- Aggiungi il salame e cuoci a 250° per 10-12 minuti.
- Appena sfornata, completa con miele scaldato con il peperoncino.

Mac and cheese | primi | 25 | 🧀 | pc | tt
Maccheroni|Pipe rigate|Pasta corta=180 g; Cheddar|Emmental=100 g; Latte=250 ml; Burro=20 g; Farina 00=20 g; Pangrattato=2 cucchiai; Paprika=q.b.
- Sciogli il burro, aggiungi la farina e poi il latte e fai addensare.
- Unisci il formaggio grattugiato fino a una crema.
- Mescola con la pasta al dente, cospargi di pangrattato e gratina in friggitrice a 190° per 5 minuti.

Breakfast burrito | colazione | 20 | 🌯 | | tt
Tortillas=2 pz; Uova=3 pz; Pancetta|Salsiccia=60 g; Patate=1 pz; Emmental|Sottilette=40 g; Avocado=1/2 pz
- Cuoci le patate a cubetti e la pancetta in padella.
- Aggiungi le uova sbattute e strapazza.
- Riempi le tortillas con il formaggio e l'avocado, arrotola e tosta 1 minuto per lato.

Muffin salati di uova | colazione | 25 | 🧁 | | tt af
Uova=4 pz; Prosciutto cotto=60 g; Spinaci|Zucchine=50 g; Pomodorini=4 pz; Parmigiano Reggiano=20 g; Sale=q.b.
- Sbatti le uova con parmigiano e sale.
- Distribuisci prosciutto e verdure nei pirottini di silicone e versa le uova.
- Cuoci in friggitrice a 160° per 12 minuti (o in forno a 180° per 18).

Matcha latte | colazione | 5 | 🍵 | | tt
Matcha=2 cucchiaini; Latte|Latte di avena=400 ml; Miele|Sciroppo d'acero=2 cucchiaini
- Sciogli il matcha in poca acqua calda (non bollente) con una frusta.
- Scalda e monta il latte (o versalo freddo con ghiaccio).
- Versa il latte sul matcha e dolcifica con miele.

Iced latte alla vaniglia | snackdolci | 5 | 🧋 | | tt
Caffè=2 tazzine; Latte=300 ml; Sciroppo d'acero|Zucchero=2 cucchiaini; Vaniglia|Vanillina=q.b.
- Prepara il caffè e lascialo raffreddare.
- Riempi due bicchieri di ghiaccio, aggiungi latte e vaniglia.
- Versa sopra il caffè e dolcifica.

Gelato proteico ai fiocchi di latte | dolci | 10 | 🍨 | | tt
Fiocchi di latte=250 g; Miele|Sciroppo d'acero=2 cucchiai; Frutti di bosco|Banane=150 g; Cacao amaro|Crema di nocciole=1 cucchiaio
- Frulla i fiocchi di latte con il miele fino a una crema liscissima.
- Aggiungi frutta o cacao e frulla ancora.
- Metti in freezer 2-3 ore mescolando ogni ora.

Tanghulu di fragole | snackdolci | 20 | 🍓 | | tt
Fragole=250 g; Zucchero=150 g
- Infila le fragole ben asciutte su spiedini.
- Scalda lo zucchero con 75 ml d'acqua senza mescolare finché arriva a 150° (una goccia in acqua fredda diventa vetro).
- Immergi gli spiedini nello sciroppo e poi subito in acqua e ghiaccio.

Crookie | snackdolci | 20 | 🥐 | | tt af
Croissant|Cornetti=2 pz; Burro=30 g; Zucchero di canna|Zucchero=30 g; Farina 00=40 g; Uova=1/2 pz; Gocce di cioccolato=30 g
- Prepara un impasto da biscotto con burro, zucchero, uovo, farina e gocce.
- Apri i croissant, mettine un po' dentro e uno strato sopra.
- Cuoci in friggitrice a 160° per 8 minuti (o in forno a 180° per 12).

Insalata di legumi densa | insalate | 15 | 🫘 | p | tt
Ceci=240 g; Fagioli cannellini|Fagioli=240 g; Cetrioli=1 pz; Pomodori secchi=40 g; Feta=80 g; Cipolle rosse=1/4 pz; Prezzemolo=q.b.; Limoni=1 pz; Olio extravergine di oliva=3 cucchiai
- Sciacqua i legumi e scolali bene.
- Taglia tutto a dadini piccolissimi.
- Condisci con limone e olio e lascia insaporire in frigo. Dura 3 giorni.

Burrata, pesche e basilico | insalate | 10 | 🍑 | p | tt
Burrata=1 pz; Pesche|Nettarine=2 pz; Basilico=q.b.; Prosciutto crudo=60 g; Olio extravergine di oliva=2 cucchiai; Glassa di aceto balsamico=q.b.
- Taglia le pesche a spicchi.
- Disponile con la burrata al centro e il crudo.
- Completa con basilico, olio e glassa balsamica.

Pasta one pot | primi | 20 | 🍝 | pc | tt
Spaghetti|Linguine=180 g; Pomodorini=250 g; Cipolle=1/2 pz; Aglio=1 spicchio; Basilico=q.b.; Olio extravergine di oliva=2 cucchiai; Parmigiano Reggiano=q.b.; Sale=q.b.
- Metti in una padella larga la pasta cruda, pomodorini, cipolla affettata, aglio, basilico e olio.
- Copri con 500 ml d'acqua salata e porta a bollore.
- Cuoci mescolando 10-12 minuti finché l'acqua diventa una salsa. Completa con parmigiano.

Banana sushi | snackdolci | 5 | 🍌 | | tt
Banane=1 pz; Crema di nocciole|Burro di arachidi=2 cucchiai; Granola|Cereali=20 g; Cocco rapé|Granella di nocciole=q.b.
- Spalma la banana sbucciata con la crema.
- Rotolala nella granola o nel cocco.
- Taglia a rondelle come fosse sushi.

Tiramisù al pistacchio | dolci | 30 | 🍰 | | tt
Savoiardi=150 g; Mascarpone=250 g; Crema spalmabile al pistacchio=100 g; Panna fresca=150 ml; Latte=150 ml; Pistacchi=30 g
- Monta panna e mascarpone, poi aggiungi la crema di pistacchio.
- Bagna i savoiardi nel latte e alternali con la crema.
- Finisci con granella di pistacchi e lascia in frigo 3 ore.

Rotolo alla crema di nocciole | dolci | 25 | 🍫 | | tt
Uova=3 pz; Zucchero=70 g; Farina 00=70 g; Crema di nocciole=150 g; Zucchero a velo=q.b.
- Monta uova e zucchero per 10 minuti, incorpora la farina.
- Stendi su carta forno e cuoci a 200° per 7 minuti.
- Arrotola ancora caldo, poi srotola, spalma la crema e riavvolgi. Spolvera di zucchero a velo.

Uova Benedict | colazione | 25 | 🍳 | |
Uova=4 pz; Pane in cassetta|Muffin inglesi|Pane=2 pz; Prosciutto cotto|Bacon=4 fette; Burro=60 g; Limoni=1/2 pz; Aceto=1 cucchiaio
- Per la salsa: monta 2 tuorli con limone a bagnomaria e aggiungi il burro fuso a filo.
- Cuoci 2 uova in camicia in acqua con aceto, 3 minuti.
- Tosta il pane, aggiungi prosciutto, uovo e salsa.

Granola fatta in casa | colazione | 30 | 🥣 | | af
Fiocchi d'avena=200 g; Miele=60 g; Mandorle|Noci=60 g; Olio di semi=2 cucchiai; Cannella=q.b.; Uvetta=40 g
- Mescola avena, frutta secca tritata, miele, olio e cannella.
- Stendi su carta forno e cuoci a 160° per 20 minuti mescolando (in friggitrice 150° per 12).
- Aggiungi l'uvetta quando è fredda e conserva in un barattolo.

Porridge al cacao e banana | colazione | 10 | 🥣 | |
Fiocchi d'avena=80 g; Latte=300 ml; Cacao amaro=1 cucchiaio; Banane=1 pz; Miele=2 cucchiaini; Burro di arachidi=1 cucchiaio
- Cuoci avena, latte e cacao 5 minuti mescolando.
- Versa nelle ciotole.
- Completa con banana, miele e burro di arachidi.

Spremuta e toast integrale | colazione | 10 | 🍊 | |
Arance=4 pz; Pane integrale=4 fette; Ricotta|Burro=60 g; Marmellata|Miele=2 cucchiai
- Spremi le arance.
- Tosta il pane e spalma ricotta e marmellata.

Pasta zucchine e gamberi | primi | 25 | 🦐 | pc |
Linguine|Spaghetti|Trofie=180 g; Gamberi=250 g; Zucchine=2 pz; Aglio=1 spicchio; Pomodorini=6 pz; Prezzemolo=q.b.; Olio extravergine di oliva=3 cucchiai
- Rosola le zucchine a dadini con olio e aglio.
- Aggiungi pomodorini e gamberi sgusciati e cuoci 3 minuti.
- Salta la pasta nel sugo con prezzemolo.

Pasta salsiccia e panna | primi | 20 | 🍝 | pc |
Penne|Mezze maniche=180 g; Salsiccia=200 g; Panna da cucina=150 ml; Cipolle=1/4 pz; Parmigiano Reggiano=30 g; Pepe=q.b.
- Rosola la cipolla e la salsiccia sbriciolata.
- Aggiungi la panna e fai restringere.
- Salta la pasta con parmigiano e pepe.

Pasta ricotta e pomodorini | primi | 15 | 🍅 | pc |
Penne|Fusilli=180 g; Ricotta=150 g; Pomodorini=12 pz; Basilico=q.b.; Parmigiano Reggiano=20 g; Olio extravergine di oliva=2 cucchiai
- Lavora la ricotta con parmigiano, olio e un mestolo d'acqua di cottura.
- Taglia i pomodorini e saltali 2 minuti in padella.
- Mescola pasta, crema di ricotta, pomodorini e basilico.

Risotto al limone | primi | 30 | 🍋 | pc |
Riso Carnaroli|Riso=160 g; Limoni=1 pz; Brodo|Dado|Brodo vegetale pronto=800 ml; Cipolle=1/2 pz; Burro=30 g; Parmigiano Reggiano=40 g; Vino bianco=50 ml
- Soffriggi la cipolla nel burro, tosta il riso e sfuma col vino.
- Cuoci con il brodo poco alla volta.
- A fine cottura manteca con burro, parmigiano, scorza e un po' di succo di limone.

Risotto al pomodoro | primi | 30 | 🍅 | pc |
Riso Carnaroli|Riso=160 g; Passata di pomodoro=250 g; Brodo|Dado|Brodo vegetale pronto=600 ml; Cipolle=1/2 pz; Burro=20 g; Parmigiano Reggiano=40 g; Basilico=q.b.; Mozzarella|Burrata=100 g
- Soffriggi la cipolla, tosta il riso e aggiungi la passata.
- Cuoci con il brodo caldo.
- Manteca con burro e parmigiano e servi con mozzarella e basilico.

Tortellini al ragù | primi | 20 | 🥟 | pc |
Tortellini=250 g; Ragù pronto|Ragù=200 g; Parmigiano Reggiano=30 g
- Scalda il ragù in padella.
- Cuoci i tortellini e saltali nel sugo.
- Servi con parmigiano.

Pasta peperoni e salsiccia | primi | 30 | 🫑 | pc |
Rigatoni|Penne=180 g; Salsiccia=150 g; Peperoni=1 pz; Cipolle=1/2 pz; Passata di pomodoro=150 g; Pecorino=20 g; Olio extravergine di oliva=2 cucchiai
- Rosola cipolla e peperone a listarelle, poi la salsiccia sbriciolata.
- Aggiungi la passata e cuoci 10 minuti.
- Salta la pasta e completa con pecorino.

Pasta broccoli e acciughe | primi | 25 | 🥦 | pc |
Orecchiette|Penne=180 g; Broccoli=300 g; Acciughe sott'olio=3 pz; Aglio=1 spicchio; Peperoncino=q.b.; Pangrattato=2 cucchiai; Olio extravergine di oliva=3 cucchiai
- Cuoci i broccoli nell'acqua della pasta, poi butta la pasta.
- Sciogli acciughe, aglio e peperoncino nell'olio.
- Salta pasta e broccoli e completa con pangrattato tostato.

Spaghetti alle cozze | primi | 30 | 🦪 | pc |
Spaghetti|Linguine=180 g; Cozze=700 g; Pomodorini=8 pz; Aglio=2 spicchi; Prezzemolo=q.b.; Vino bianco=50 ml; Olio extravergine di oliva=3 cucchiai
- Apri le cozze in padella con olio, aglio e vino, poi sgusciane metà.
- Aggiungi i pomodorini e il loro liquido filtrato.
- Finisci la cottura degli spaghetti nel sugo con prezzemolo.

Pollo ai peperoni | carne | 35 | 🫑 | pc |
Petto di pollo|Sovracosce di pollo=400 g; Peperoni=2 pz; Cipolle=1 pz; Passata di pomodoro=150 g; Olio extravergine di oliva=3 cucchiai; Sale=q.b.
- Rosola il pollo a pezzi e mettilo da parte.
- Stufa cipolla e peperoni, aggiungi la passata.
- Rimetti il pollo e cuoci coperto 15 minuti.

Pollo teriyaki | carne | 25 | 🍗 | pc | tt
Sovracosce di pollo|Petto di pollo=400 g; Salsa di soia=4 cucchiai; Miele=2 cucchiai; Zenzero=q.b.; Aglio=1 spicchio; Semi di sesamo=q.b.; Riso basmati|Riso=150 g
- Rosola il pollo a pezzi finché dorato.
- Aggiungi soia, miele, zenzero e aglio e fai glassare 5 minuti.
- Servi con riso, sesamo e cipollotto.

Hamburger di pollo | carne | 20 | 🍔 | pc | af
Macinato di pollo|Petto di pollo=300 g; Pangrattato=30 g; Parmigiano Reggiano=20 g; Panini per hamburger=2 pz; Insalata=q.b.; Pomodori=1 pz; Maionese=q.b.
- Impasta il macinato con pangrattato, parmigiano e sale e forma due burger.
- Cuocili in padella o in friggitrice a 190° per 12 minuti.
- Componi i panini con insalata, pomodoro e maionese.

Kebab di pollo fatto in casa | carne | 30 | 🥙 | c | af
Petto di pollo|Sovracosce di pollo=350 g; Yogurt greco=150 g; Paprika=1 cucchiaino; Cumino=q.b.; Pita|Piadine=2 pz; Pomodori=1 pz; Insalata|Cavolo cappuccio=q.b.; Cipolle rosse=1/4 pz
- Marina il pollo a striscioline con metà yogurt e spezie.
- Cuoci in padella o in friggitrice a 200° per 12 minuti.
- Farcisci la pita con pollo, verdure e yogurt salato con aglio.

Spezzatino di tacchino con piselli | carne | 40 | 🍲 | pc |
Fesa di tacchino|Petto di tacchino=400 g; Piselli surgelati|Piselli=200 g; Cipolle=1/2 pz; Passata di pomodoro=150 g; Vino bianco=50 ml; Farina 00=1 cucchiaio; Olio extravergine di oliva=2 cucchiai
- Infarina il tacchino a cubetti e rosolalo con la cipolla.
- Sfuma col vino, aggiungi passata e piselli.
- Cuoci coperto 25 minuti.

Pollo e patate in padella | carne | 40 | 🍗 | pc |
Sovracosce di pollo|Cosce di pollo=4 pz; Patate=3 pz; Rosmarino=q.b.; Aglio=2 spicchi; Vino bianco=50 ml; Olio extravergine di oliva=3 cucchiai
- Rosola il pollo da tutti i lati.
- Aggiungi patate a cubetti, aglio, rosmarino e sfuma col vino.
- Cuoci coperto 25 minuti, poi scopri e fai rosolare.

Scaloppine al vino bianco | carne | 20 | 🥩 | pc |
Fettine di vitello|Scaloppine=300 g; Farina 00=2 cucchiai; Burro=30 g; Vino bianco=80 ml; Prezzemolo=q.b.
- Infarina le fettine.
- Rosolale nel burro un minuto per lato.
- Sfuma col vino e fai addensare. Completa con prezzemolo.

Cozze alla marinara | pesce | 25 | 🦪 | pc |
Cozze=1 kg; Pomodorini=10 pz; Aglio=2 spicchi; Prezzemolo=q.b.; Vino bianco=50 ml; Pane casereccio|Pane=4 fette; Olio extravergine di oliva=3 cucchiai
- Scalda olio e aglio, aggiungi pomodorini e cuoci 3 minuti.
- Unisci le cozze e il vino e copri finché si aprono.
- Completa con prezzemolo e servi con pane tostato.

Gamberoni alla griglia | pesce | 15 | 🦐 | pc |
Gamberoni|Gamberi=400 g; Limoni=1 pz; Aglio=1 spicchio; Prezzemolo=q.b.; Olio extravergine di oliva=3 cucchiai; Sale=q.b.
- Incidi i gamberoni sul dorso e marinali con olio, aglio e prezzemolo.
- Cuocili sulla piastra rovente 2-3 minuti per lato.
- Servi con limone.

Calamari ripieni | pesce | 45 | 🦑 | pc |
Calamari=4 pz; Pangrattato=60 g; Parmigiano Reggiano=20 g; Uova=1 pz; Prezzemolo=q.b.; Aglio=1 spicchio; Passata di pomodoro=200 g; Olio extravergine di oliva=3 cucchiai
- Trita i tentacoli e mescolali con pangrattato, uovo, parmigiano, aglio e prezzemolo.
- Riempi i calamari e chiudili con uno stecchino.
- Cuocili nella passata coperti per 25 minuti.

Orata al forno con patate | pesce | 45 | 🐟 | pc |
Orata=2 pz; Patate=3 pz; Pomodorini=8 pz; Olive=30 g; Rosmarino=q.b.; Olio extravergine di oliva=4 cucchiai; Sale=q.b.
- Precuoci le patate a fette in forno 15 minuti.
- Aggiungi le orate, pomodorini e olive.
- Cuoci a 200° per 25 minuti.

Tonno in agrodolce con cipolle | pesce | 25 | 🐟 | pc |
Tonno fresco=350 g; Cipolle rosse=2 pz; Aceto di vino rosso|Aceto=3 cucchiai; Zucchero=1 cucchiaio; Olio extravergine di oliva=3 cucchiai; Menta=q.b.
- Stufa le cipolle affettate nell'olio 10 minuti, aggiungi aceto e zucchero.
- Scotta il tonno a tranci 1-2 minuti per lato.
- Servi il tonno coperto dalle cipolle e menta.

Salmone con avocado e lime | pesce | 15 | 🥑 | pc |
Salmone fresco|Salmone=300 g; Avocado=1 pz; Lime|Limoni=1 pz; Pomodorini=8 pz; Coriandolo|Prezzemolo=q.b.; Olio extravergine di oliva=1 cucchiaio
- Cuoci il salmone in padella 3 minuti per lato.
- Prepara una salsa con avocado e pomodorini a cubetti, lime e coriandolo.
- Servi il salmone con la salsa sopra.

Polpette di ricotta al sugo | veg | 35 | 🍅 | pc |
Ricotta=250 g; Uova=1 pz; Pangrattato=60 g; Parmigiano Reggiano=40 g; Passata di pomodoro=400 g; Basilico=q.b.; Olio extravergine di oliva=2 cucchiai
- Impasta ricotta, uovo, pangrattato e parmigiano e forma le polpette.
- Prepara il sugo con olio, passata e basilico.
- Cuoci le polpette nel sugo 15 minuti girandole delicatamente.

Crespelle ricotta e spinaci | veg | 50 | 🥞 | pc |
Farina 00=100 g; Latte=250 ml; Uova=2 pz; Ricotta=250 g; Spinaci surgelati|Spinaci=300 g; Besciamella=200 ml; Parmigiano Reggiano=40 g
- Prepara le crespelle con farina, latte e uova in padella.
- Riempi con ricotta e spinaci cotti e arrotola.
- Copri con besciamella e parmigiano e gratina a 200° per 15 minuti.

Torta di patate e zucchine | veg | 45 | 🥧 | pc | af
Patate=2 pz; Zucchine=2 pz; Uova=2 pz; Parmigiano Reggiano=40 g; Scamorza|Mozzarella=80 g; Pangrattato=2 cucchiai; Sale=q.b.
- Grattugia patate e zucchine e strizzale.
- Mescola con uova, parmigiano e formaggio a cubetti.
- Versa in una teglia con pangrattato e cuoci a 180° per 30 minuti (in friggitrice 170° per 20).

Uova e peperoni | veg | 25 | 🫑 | pc |
Uova=4 pz; Peperoni=2 pz; Cipolle=1/2 pz; Olio extravergine di oliva=3 cucchiai; Sale=q.b.
- Stufa cipolla e peperoni a listarelle per 15 minuti.
- Aggiungi le uova sbattute e mescola finché si rapprendono.

Frittata al forno con verdure | veg | 30 | 🍳 | pc |
Uova=6 pz; Zucchine=1 pz; Peperoni=1 pz; Pomodorini=8 pz; Parmigiano Reggiano=40 g; Latte=50 ml; Sale=q.b.
- Taglia le verdure a dadini e mettile in una teglia con carta forno.
- Versa sopra le uova sbattute con latte e parmigiano.
- Cuoci a 180° per 20 minuti.

Zuppa di pomodoro | zuppe | 30 | 🍅 | c |
Pomodori pelati=800 g; Cipolle=1 pz; Aglio=1 spicchio; Brodo|Dado|Brodo vegetale pronto=300 ml; Basilico=q.b.; Panna da cucina=50 ml; Pane=4 fette; Olio extravergine di oliva=2 cucchiai
- Rosola cipolla e aglio, aggiungi pelati e brodo e cuoci 20 minuti.
- Frulla con il basilico e aggiungi la panna.
- Servi con crostini di pane.

Crema di cavolfiore | zuppe | 30 | 🥦 | c |
Cavolfiore=1 pz; Patate=1 pz; Cipolle=1/2 pz; Brodo|Dado|Brodo vegetale pronto=700 ml; Parmigiano Reggiano=30 g; Olio extravergine di oliva=2 cucchiai
- Rosola la cipolla, aggiungi cavolfiore e patata a pezzi.
- Copri col brodo e cuoci 20 minuti.
- Frulla e servi con parmigiano e olio.

Minestra di riso e piselli | zuppe | 30 | 🫛 | c |
Riso=120 g; Piselli surgelati|Piselli=250 g; Cipolle=1/2 pz; Brodo|Dado=1 l; Burro=20 g; Parmigiano Reggiano=30 g
- Stufa la cipolla nel burro, aggiungi i piselli e il brodo.
- Dopo 10 minuti aggiungi il riso e cuoci 15 minuti.
- Servi con parmigiano.

Zuppa di ceci e rosmarino | zuppe | 30 | 🥣 | c |
Ceci=480 g; Aglio=1 spicchio; Rosmarino=q.b.; Brodo|Dado|Brodo vegetale pronto=600 ml; Pane=4 fette; Olio extravergine di oliva=3 cucchiai
- Soffriggi aglio e rosmarino, aggiungi ceci e brodo.
- Cuoci 15 minuti e frulla metà della zuppa.
- Servi con pane tostato e olio crudo.

Insalata di cavolo cappuccio | contorni | 15 | 🥬 | pc |
Cavolo cappuccio=400 g; Carote=2 pz; Maionese|Yogurt greco=3 cucchiai; Aceto di mele|Aceto=1 cucchiaio; Senape=1 cucchiaino; Sale=q.b.
- Affetta finissimo il cavolo e grattugia le carote.
- Mescola maionese, aceto e senape.
- Condisci e lascia riposare 15 minuti.

Cipolle rosse al forno | contorni | 35 | 🧅 | pc | af
Cipolle rosse=4 pz; Aceto balsamico=2 cucchiai; Zucchero di canna|Zucchero=1 cucchiaino; Olio extravergine di oliva=2 cucchiai; Timo|Rosmarino=q.b.
- Taglia le cipolle in quattro.
- Condiscile con olio, aceto, zucchero ed erbe.
- Cuoci a 190° per 30 minuti (in friggitrice 180° per 18).

Melanzane grigliate sott'olio veloci | contorni | 25 | 🍆 | pc |
Melanzane=2 pz; Aglio=1 spicchio; Menta|Prezzemolo=q.b.; Peperoncino=q.b.; Olio extravergine di oliva=5 cucchiai; Sale=q.b.
- Affetta le melanzane e grigliale.
- Condiscile a strati con olio, aglio, menta e peperoncino.
- Lasciale insaporire almeno 30 minuti.

Patate e piselli in umido | contorni | 30 | 🥔 | pc |
Patate=3 pz; Piselli surgelati|Piselli=250 g; Cipolle=1/2 pz; Passata di pomodoro=150 g; Olio extravergine di oliva=3 cucchiai; Sale=q.b.
- Soffriggi la cipolla, aggiungi patate a cubetti, piselli e passata.
- Aggiungi un bicchiere d'acqua e cuoci coperto 20 minuti.

Pizza in padella | pizza | 30 | 🍕 | c |
Farina 00=250 g; Lievito istantaneo per salati|Lievito per dolci=8 g; Yogurt bianco|Yogurt=125 g; Passata di pomodoro=150 g; Mozzarella per pizza|Mozzarella=150 g; Olio extravergine di oliva=2 cucchiai; Origano=q.b.
- Impasta farina, lievito, yogurt, olio, sale e poca acqua (niente lievitazione).
- Stendi due dischi e cuocili in padella coperta 4 minuti.
- Gira, condisci con passata e mozzarella e cuoci coperto altri 5 minuti.

Focaccia barese | pizza | 180 | 🫓 | |
Farina 00|Semola=300 g; Patate=1 pz; Lievito di birra secco|Lievito di birra=4 g; Pomodorini=15 pz; Olive=40 g; Origano=q.b.; Olio extravergine di oliva=60 ml
- Impasta farina, patata lessa schiacciata, lievito, 180 ml d'acqua e sale; lascia lievitare 2 ore.
- Stendi in teglia ben oliata e schiaccia sopra pomodorini e olive.
- Condisci con origano, olio e sale e cuoci a 230° per 25 minuti.

Piadina fatta in casa | pizza | 25 | 🫓 | pc |
Farina 00=300 g; Strutto|Olio extravergine di oliva=40 g; Latte=130 ml; Bicarbonato=1 pizzico; Sale=1 cucchiaino; Prosciutto crudo=80 g; Squacquerone|Stracchino=100 g
- Impasta farina, strutto o olio, latte, sale e bicarbonato e lascia riposare 15 minuti.
- Dividi in 4 palline e stendile sottili.
- Cuoci su padella rovente 1-2 minuti per lato e farcisci.

Panini con salsiccia e friarielli | pizza | 25 | 🥖 | pc |
Panini|Ciabatta=2 pz; Salsiccia=2 pz; Friarielli|Cime di rapa=300 g; Aglio=1 spicchio; Provola|Scamorza=60 g; Olio extravergine di oliva=2 cucchiai
- Ripassa i friarielli lessati in padella con olio e aglio.
- Cuoci la salsiccia aperta a metà sulla piastra.
- Farcisci i panini con salsiccia, friarielli e provola.

Frittelle di zucchine | salati | 25 | 🥒 | | af
Zucchine=2 pz; Uova=1 pz; Farina 00=50 g; Parmigiano Reggiano=30 g; Menta=q.b.; Sale=q.b.
- Grattugia le zucchine e strizzale bene.
- Mescola con uovo, farina, parmigiano e menta.
- Cuoci a cucchiaiate in padella con poco olio o in friggitrice a 190° per 10 minuti.

Pinzimonio | salati | 10 | 🥕 | |
Carote=2 pz; Sedano=2 pz; Finocchi=1 pz; Peperoni=1 pz; Ravanelli|Cetrioli=4 pz; Olio extravergine di oliva=4 cucchiai; Sale=q.b.; Pepe=q.b.
- Taglia tutte le verdure a bastoncini.
- Prepara una ciotolina di olio, sale e pepe per intingere.

Guacamole con nachos | salati | 10 | 🥑 | | tt
Avocado=2 pz; Lime|Limoni=1 pz; Pomodori=1 pz; Cipolle rosse=1/4 pz; Coriandolo|Prezzemolo=q.b.; Tortilla chips|Chips di mais=150 g; Sale=q.b.
- Schiaccia l'avocado con lime e sale.
- Aggiungi pomodoro e cipolla a dadini e coriandolo.
- Servi subito con i nachos.

Olive marinate agli agrumi | salati | 5 | 🫒 | |
Olive=200 g; Arance=1/2 pz; Limoni=1/2 pz; Aglio=1 spicchio; Rosmarino=q.b.; Olio extravergine di oliva=3 cucchiai
- Mescola le olive con olio, scorze di agrumi, aglio e rosmarino.
- Lascia insaporire almeno 30 minuti.

Pancake al cacao | snackdolci | 20 | 🥞 | |
Farina 00=110 g; Cacao amaro=15 g; Latte=160 ml; Uova=1 pz; Zucchero=20 g; Lievito per dolci=4 g; Fragole=q.b.
- Mescola gli ingredienti secchi, poi aggiungi uovo e latte.
- Cuoci i pancake in padella antiaderente.
- Servi con fragole e un filo di miele.

Ghiaccioli alla frutta | snackdolci | 10 | 🍧 | |
Fragole|Pesche|Anguria=300 g; Succo di limone|Limoni=1/2 pz; Zucchero|Miele=2 cucchiai
- Frulla la frutta con limone e zucchero.
- Versa negli stampi da ghiacciolo.
- Congela almeno 5 ore.

Muffin al cioccolato | snackdolci | 35 | 🧁 | | af
Farina 00=180 g; Cacao amaro=30 g; Zucchero=120 g; Uova=2 pz; Latte=120 ml; Olio di semi=80 ml; Gocce di cioccolato=60 g; Lievito per dolci=8 g
- Mescola gli ingredienti liquidi e poi quelli secchi senza lavorare troppo.
- Riempi i pirottini per 2/3 e aggiungi le gocce.
- Cuoci in forno a 180° per 20 minuti (in friggitrice 160° per 12-14).

Plumcake allo yogurt | dolci | 55 | 🍰 | |
Yogurt bianco|Yogurt=125 g; Farina 00=220 g; Zucchero=140 g; Uova=3 pz; Olio di semi=70 ml; Lievito per dolci=12 g; Limoni=1 pz
- Monta uova e zucchero, aggiungi yogurt, olio e scorza di limone.
- Unisci farina e lievito.
- Cuoci in uno stampo da plumcake a 175° per 40 minuti.

Torta al limone | dolci | 50 | 🍋 | |
Farina 00=200 g; Zucchero=150 g; Uova=3 pz; Burro=100 g; Limoni=2 pz; Lievito per dolci=12 g; Zucchero a velo=q.b.
- Monta uova e zucchero, aggiungi burro fuso, succo e scorza dei limoni.
- Unisci farina e lievito e versa in tortiera.
- Cuoci a 180° per 35 minuti e spolvera di zucchero a velo.

Crostata al cioccolato | dolci | 60 | 🥧 | |
Farina 00=250 g; Burro=120 g; Zucchero=100 g; Uova=1 pz; Cacao amaro=20 g; Cioccolato fondente=150 g; Panna fresca=150 ml
- Prepara la frolla al cacao e lasciala in frigo 30 minuti.
- Stendila nella tortiera e cuocila in bianco a 180° per 20 minuti con dei pesi.
- Riempi con la ganache (cioccolato sciolto nella panna calda) e lascia rapprendere in frigo.

Biscotti al burro | dolci | 30 | 🍪 | | af
Farina 00=250 g; Burro=150 g; Zucchero a velo=90 g; Uova=1 pz; Vaniglia|Vanillina=q.b.
- Lavora burro morbido e zucchero, aggiungi tuorlo e vaniglia, poi la farina.
- Forma i biscotti con la sac à poche o lo stampino.
- Cuoci a 180° per 12 minuti (in friggitrice 160° per 8).

Panna cotta al caramello | dolci | 20 | 🍮 | |
Panna fresca=300 ml; Latte=100 ml; Zucchero=60 g; Colla di pesce=5 g; Caramello|Zucchero=q.b.
- Ammolla la gelatina in acqua fredda.
- Scalda panna, latte e zucchero e sciogli la gelatina.
- Versa negli stampini con il caramello sul fondo e lascia in frigo 4 ore.

Semifreddo al caffè | dolci | 20 | ☕ | |
Panna fresca=250 ml; Mascarpone=150 g; Zucchero a velo=60 g; Caffè=2 tazzine; Cacao amaro=q.b.
- Monta la panna con mascarpone e zucchero a velo.
- Aggiungi il caffè freddo.
- Versa in uno stampo e congela almeno 5 ore. Servi con cacao.

Salame di biscotti alla nocciola | dolci | 20 | 🍫 | |
Biscotti secchi|Biscotti=200 g; Crema di nocciole=150 g; Burro=40 g; Nocciole=40 g; Zucchero a velo=q.b.
- Sbriciola i biscotti grossolanamente.
- Mescola con crema di nocciole, burro fuso e nocciole.
- Forma un salame con la carta forno, lascia in frigo 3 ore e rotola nello zucchero a velo.

Torta di mele in friggitrice | dolci | 40 | 🍎 | | af
Mele=2 pz; Farina 00=120 g; Zucchero=70 g; Uova=1 pz; Latte=60 ml; Olio di semi=40 ml; Lievito per dolci=6 g
- Mescola uovo, zucchero, latte e olio, poi farina e lievito.
- Versa in una teglia piccola che entra nel cestello e copri con fettine di mela.
- Cuoci a 160° per 25-30 minuti (fai la prova stecchino).

Crumble di frutti di bosco | dolci | 30 | 🫐 | | af
Frutti di bosco=300 g; Farina 00=80 g; Burro=50 g; Zucchero di canna|Zucchero=60 g; Fiocchi d'avena=30 g; Gelato|Yogurt greco=q.b.
- Metti i frutti di bosco in una pirofila con un cucchiaio di zucchero.
- Sbriciola farina, burro freddo, zucchero e avena e coprili.
- Cuoci a 180° per 20 minuti (in friggitrice 170° per 15). Servi tiepido col gelato.

Bruschette in friggitrice | salati | 10 | 🍞 | | af
Pane casereccio|Pane=4 fette; Pomodori=2 pz; Aglio=1 spicchio; Basilico=q.b.; Olio extravergine di oliva=2 cucchiai; Sale=q.b.
- Tosta il pane in friggitrice a 200° per 4 minuti.
- Strofina l'aglio e aggiungi pomodori a dadini con olio, sale e basilico.

Arrosticini in friggitrice | carne | 15 | 🍢 | pc | af
Arrosticini|Spiedini di carne=12 pz; Sale=q.b.; Pane casereccio|Pane=4 fette; Olio extravergine di oliva=1 cucchiaio
- Disponi gli spiedini nel cestello senza sovrapporli.
- Cuoci a 200° per 8 minuti girandoli a metà.
- Sala e servi con pane bruscato e olio.

Peperoni ripieni di riso | veg | 40 | 🫑 | pc | af
Peperoni=2 pz; Riso=100 g; Mozzarella=100 g; Pomodorini=8 pz; Parmigiano Reggiano=30 g; Basilico=q.b.; Olio extravergine di oliva=2 cucchiai
- Lessa il riso al dente e mescolalo con pomodorini, mozzarella, parmigiano e basilico.
- Taglia i peperoni a metà, svuotali e riempili.
- Cuoci a 180° per 30 minuti (in friggitrice 170° per 20).

Zucchine ripiene di carne | carne | 40 | 🥒 | pc | af
Zucchine=3 pz; Carne macinata=200 g; Uova=1 pz; Parmigiano Reggiano=30 g; Pangrattato=30 g; Passata di pomodoro=150 g
- Svuota le zucchine e trita la polpa.
- Impasta carne, polpa, uovo, parmigiano e pangrattato e riempi le zucchine.
- Copri con un velo di passata e cuoci a 180° per 30 minuti (in friggitrice 170° per 20).
`;

// ---------- parsing ----------
const slug = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

function parseQty(txt) {
  txt = txt.trim();
  if (/^q\.?b\.?$/i.test(txt)) return { qty: 0, unit: "q.b.", qb: true };
  const m = txt.match(/^(\d+(?:[.,]\d+)?)(?:\/(\d+))?\s*(.*)$/);
  if (!m) return { qty: 0, unit: txt, qb: true };
  let qty = parseFloat(m[1].replace(",", "."));
  if (m[2]) qty = qty / parseFloat(m[2]);
  return { qty, unit: m[3].trim(), qb: false };
}

export const RECIPES = RAW.trim().split(/\n\s*\n/).map((block) => {
  const lines = block.split("\n").map((l) => l.trim()).filter(Boolean);
  const [name, cat, min, emoji, when, tags] = lines[0].split("|").map((s) => s.trim());
  const ingredients = lines[1].split(";").map((s) => s.trim()).filter(Boolean).map((part) => {
    const [names, q] = part.split("=");
    const alts = names.split("|").map((s) => s.trim());
    return { name: alts[0], alts, ...parseQty(q || "q.b.") };
  });
  const steps = lines.slice(2).filter((l) => l.startsWith("-")).map((l) => l.replace(/^-\s*/, ""));
  return {
    id: slug(name), name, cat, min: parseInt(min, 10) || 0, emoji, when: when || "",
    tags: (tags || "").split(/\s+/).filter(Boolean), ingredients, steps,
  };
});
