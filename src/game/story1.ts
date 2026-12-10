import type { Enemy, GameState, Scene } from "./types";
import { hasFlag } from "./engine";

export const lim = (n: number, lo = 3, hi = 92) => Math.max(lo, Math.min(hi, Math.round(n)));
export const notFlag = (f: string) => (s: GameState) => (hasFlag(s, f) ? 0 : 100);
export const yesFlag = (f: string) => (s: GameState) => (hasFlag(s, f) ? 100 : 0);

export const KASJAN: Enemy = { name: "Kasjan (Dystrykt 2)", power: 5, weapon: "maczeta" };
export const KAJA: Enemy = { name: "Kaja (Dystrykt 4)", power: 5, weapon: "trójząb" };
export const BRENN: Enemy = { name: "Brenn (Dystrykt 10)", power: 3, weapon: "zardzewiały kord" };
export const WREN: Enemy = { name: "Wren (Dystrykt 5)", power: 4, weapon: "nóż sprężynowy" };

export const DAY1: Scene[] = [
  {
    id: "start",
    title: "Sześćdziesiąt sekund",
    when: "Dzień 1 · Świt",
    place: "Kamienna polana · Róg Obfitości",
    text: [
      "Stoisz na metalowej płycie, a wokół rozciąga się Ogród Szkarłatnych Róż — pnącza w kolorze krwi i różu zwisają nad polaną jak girlandy na weselu. Pachnie słodko. Zbyt słodko. Zegar odlicza: sześćdziesiąt sekund.",
      "Róg Obfitości lśni dwadzieścia kroków przed tobą: skrzynie, łuki, topory, plecaki. Po lewej stoi Draven, po prawej Kasjan. Poprzedniego wieczoru obaj zadeklarowali przy kolacji, że pobiegną prosto do rogu — i że pierwsza krew będzie należała do nich.",
      "Zanim zegar dobiegnie zera, czujesz na piersi medalion od mamy. Gdzieś przy krawędzi areny powietrze migocze, jakby ktoś rozlał wodę po niewidzialnej szybie. Co robisz?",
    ],
    choices: [
      {
        text: "Biegnę prosto do Rogu Obfitości.",
        hint: "Broń i zapasy — ale tam będzie najwięcej krwi.",
        outcomes: [
          { weight: 55, text: "Gong. Wyrywasz się z płyty jak ze startu zawodów drwali. Ślizgasz się po rosie i dopadasz skrzyń o krok przed tłumem. Za plecami słyszysz pierwszy krzyk i pierwszy wystrzał armaty.", next: "horn_pick" },
          { weight: 25, text: "Potykasz się o korzeń ukryty w trawie. Nóż Dravena świśnie ci przy policzku, rozcina ramię — ale dopadasz skrzyń. Krew jest ciepła, a ty jesteś wściekła.", fx: { hp: -10, fear: 1 }, next: "horn_pick" },
          {
            weight: 20,
            text: "Kasjan biegnie obok ciebie i uśmiecha się szeroko, jakby przyszedł na święto. Zamiast do skrzyń, skręca w twoją stronę z maczetą w dłoni. Nie masz nic oprócz pięści.",
            combat: {
              enemy: { ...KASJAN, time: 6 },
              winText: "Kasjan osuwa się na kolana, zdziwiony, jakby nie wierzył, że to możliwe. Armata zagrzmiała za nim. Cała polana to widziała.",
              winFx: { fear: 3, kills: 1, hp: -12, sponsors: 1, flags: ["kasjan_dead"] },
              winNext: "horn_pick",
              loseText: "Maczeta rozcina ci bok. Ledwo wyrywasz się z jego uścisku i rzucasz się za skrzynie. Kasjan śmieje się, ale gdzieś z tyłu ktoś go odciąga — trwa rzeź, nie ma czasu na jedną dziewczynę.",
              loseFx: { fear: -1 },
              loseNext: "horn_pick",
            },
          },
        ],
      },
      {
        text: "Uciekam na północ, głęboko w las.",
        hint: "Cisza i bezpieczeństwo, ale z pustymi rękami.",
        outcomes: [
          { weight: 55, text: "Biegniesz, aż pękają ci płuca. Za plecami gong ucicha, ktoś krzyczy, potem następny. Szkarłatny ogród gęstnieje, a ty znikasz w nim jak cień.", fx: { fear: -1 }, next: "forest_edge" },
          { weight: 25, text: "Słyszysz kroki za sobą. Ktoś zbyt lekki, by być Karierowiczem, i zbyt uparty, by dać się zgubić. Zatrzymujesz się w cierniowym przesmyku i odwracasz.", next: "wren_encounter" },
          { weight: 20, text: "Cierniste pnącze owija ci się wokół kostki, jakby ogród nie chciał cię puścić. Zrywasz je z krwawiącą skórą i uciekasz dalej.", fx: { hp: -12, fear: -1 }, next: "forest_edge" },
        ],
      },
      {
        text: "Nie ruszam się. Stoję i obserwuję arenę.",
        hint: "Dziwne. Ryzykowne. Ale widzisz więcej niż inni.",
        outcomes: [
          { weight: 55, text: "Gong. Wszyscy ruszają, a ty stoisz jak posąg. Przez chwilę pozwalasz im się wyprzedzić — i wtedy dostrzegasz to wyraźnie: na brzegu areny niebo drży, a przy nim ktoś klęczy, grzebiąc przy czymś, co iskrzy.", fx: { rebel: 1 }, next: "field_clue", },
          { weight: 25, text: "Obserwujesz wszystko — tuż zanim nóż Dravena zahacza o twoje ramię. Nie zawahał się nawet na sekundę. Ale ty zdążyłaś zobaczyć, co chciałaś: na krańcu polany powietrze drży jak woda, a przy nim ktoś kuca.", fx: { hp: -14, rebel: 1 }, next: "field_clue" },
          {
            weight: 20,
            text: "Kasjan zauważa dziewczynę, która stoi i nie ucieka. Uznaje to za zaproszenie. Zawraca w pół kroku z maczetą w dłoni.",
            combat: {
              enemy: { ...KASJAN, time: 6 },
              winText: "Kasjan pada. Ty nawet nie wiesz, kiedy dokładnie wygrałaś — wiesz tylko, że jeszcze stoisz. Przy brzegu areny widzisz drgające powietrze i czyjąś sylwetkę.",
              winFx: { fear: 3, kills: 1, hp: -12, sponsors: 1, rebel: 1, flags: ["kasjan_dead"] },
              winNext: "field_clue",
              loseText: "Maczeta trafia cię w żebra. Turlasz się po trawie i dzięki temu widzisz przy krawędzi areny drgające powietrze i sylwetkę chłopaka. Kasjan odchodzi, bo ktoś inny krzyczy po jego imieniu.",
              loseFx: { rebel: 1 },
              loseNext: "field_clue",
            },
          },
        ],
      },
      {
        text: "Chwytam plecak z krawędzi polany i biegnę na wschód, ku rzece.",
        hint: "Zapasy i cisza — ale kto Cię zobaczy?",
        outcomes: [
          { weight: 60, text: "Zgarniasz plecak, nie zwalniając. W środku: bochenek, manierka, nóż myśliwski. Rzeka błyszczy między różanymi krzewami jak ostrze.", fx: { supplies: 2, weapon: "knife" }, next: "river_run" },
          { weight: 25, text: "Ktoś rzuca w ciebie kamieniem — tępy cios w żebra. Mimo to uciekasz z plecakiem i nożem. Syczysz przez zęby, ale idziesz.", fx: { supplies: 1, weapon: "knife", hp: -10 }, next: "river_run" },
          { weight: 15, text: "Plecak okazuje się prawie pusty: kilka sucharów i zardzewiały nóż. Ale w tym chaosie nawet to jest skarbem.", fx: { supplies: 1, weapon: "knife" }, next: "river_run" },
        ],
      },
    ],
  },

  {
    id: "horn_pick",
    title: "Skrzynie Kapitolu",
    when: "Dzień 1 · Rzeź przy rogu",
    place: "Róg Obfitości",
    text: [
      "Jesteś między skrzyniami. Wokół ciebie kłębi się chaos: krzyk, brzęk stali, ktoś ciągnie za plecak i traci rękę, ktoś inny pada bez słowa. Armata strzela raz, drugi, trzeci.",
      "Masz kilka sekund. Na stosie przed tobą widzisz: lśniący miecz, łuk z pełnym kołczanem, topór drwala z drewnianą rączką — tak podobny do tego, który trzymałaś w domu — oraz plecak z czerwonym krzyżem.",
    ],
    choices: [
      {
        text: "Chwytam topór drwala.",
        hint: "Znasz ten ciężar. Dystrykt 7 w twojej dłoni.",
        outcomes: [
          { weight: 75, text: "Rękojeść leży w twojej dłoni jak stary przyjaciel. Przez moment widzisz ojca i las, a potem znowu krew. Zaciskasz palce.", fx: { weapon: "axe", fear: 1 }, next: "horn_threat" },
          { weight: 25, text: "Wyszarpujesz topór spod ciała jakiegoś chłopca. Ktoś zahaczył cię nożem w plecy, ale dłoń już zaciska rękojeść. Dystrykt 7 nie wypuszcza narzędzi.", fx: { weapon: "axe", hp: -12, fear: 1 }, next: "horn_threat" },
        ],
      },
      {
        text: "Chwytam miecz.",
        hint: "Najlepszy blask. Najgorszy tłok.",
        outcomes: [
          { weight: 60, text: "Miecz jest lżejszy, niż wygląda. Czujesz jego głód. Przez tłum przechodzi szmer, gdy wyciągasz go z pochwy.", fx: { weapon: "sword", fear: 2 }, next: "horn_threat" },
          { weight: 40, text: "Pochwa zaplątuje się w sznur skrzynki. Zanim ją wyszarpniesz, dostajesz łokciem w twarz i nożem w udo. Ale miecz masz.", fx: { weapon: "sword", hp: -16, fear: 1 }, next: "horn_threat" },
        ],
      },
      {
        text: "Chwytam łuk i kołczan.",
        hint: "Celność ponad siłę. Cisza ponad hałas.",
        outcomes: [
          { weight: 70, text: "Łuk drży w dłoni, gotowy. Nigdy nie strzelałaś z takiego, ale wiesz, jak puszczać strzałę — drzewa nauczyły cię patrzeć tam, gdzie chcesz trafić.", fx: { weapon: "bow", flags: ["bow"], sponsors: 1 }, next: "horn_threat" },
          { weight: 30, text: "Ledwo wyrywasz łuk z rąk jakiegoś chłopaka. Jego nóż zostawia ci smugę na ręce. Nie żyje, zanim zdążysz mu coś powiedzieć.", fx: { weapon: "bow", flags: ["bow"], hp: -10 }, next: "horn_threat" },
        ],
      },
      {
        text: "Chwytam zestaw noży do rzucania i plecak.",
        hint: "Lekko, szybko, zwinnie.",
        outcomes: [
          { weight: 80, text: "Noże układają się w pasie, jakby były szyte na miarę. Plecak zarzucasz na ramię jednym ruchem. Zwinność wygrywa z siłą — czasem.", fx: { weapon: "knives", supplies: 1 }, next: "horn_threat" },
          { weight: 20, text: "Jeden nóż spada na kamień z brzękiem i zwraca na ciebie uwagę. Zdążysz uciec, ale ktoś rzuca ci kamieniem w plecy.", fx: { weapon: "knives", supplies: 1, hp: -8 }, next: "horn_threat" },
        ],
      },
      {
        text: "Biorę plecak z apteczką i nie sięgam po broń.",
        hint: "Rozsądek. Ale pusta ręka to pusta ręka.",
        outcomes: [
          { weight: 100, text: "Sięgasz po plecak i zostawiasz stal innym. W środku: bandaże, woda, suchary i fiolka z maścią Kapitolu. Gdzieś w mieście ktoś z widowni wzdycha — to nazwano rozsądkiem, choć brzmi jak tchórzostwo.", fx: { supplies: 2, hp: 12, sponsors: 1 }, next: "horn_threat" },
        ],
      },
    ],
  },

  {
    id: "horn_threat",
    title: "Ktoś biegnie w twoją stronę",
    when: "Dzień 1 · Rzeź przy rogu",
    place: "Róg Obfitości",
    text: (s) => {
      const foe = hasFlag(s, "kasjan_dead") ? "Kaja z Dystryktu 4" : "Kasjan";
      return [
        `${foe} dostrzegł cię w tłumie. Przedziera się przez ciała z szerokim, drapieżnym uśmiechem. Jedyną rzeczą między wami jest stos skrzyń i tchórzliwy czas.`,
        `Słyszysz swój oddech. W głowie rozbrzmiewa głos Brama: „Pierwsza minuta decyduje o tym, kim będziesz przez resztę igrzysk. Ofiarą. Albo legendą.”`,
      ];
    },
    choices: [
      {
        text: "Staję i walczę.",
        hint: "Odwaga. I jeśli wygrasz — strach u innych.",
        outcomes: [
          {
            weight: (s) => (hasFlag(s, "kasjan_dead") ? 0 : 100),
            text: "Kasjan ryczy z radości i rzuca się na ciebie. Wszystko inne znika.",
            combat: {
              enemy: KASJAN,
              winText: "Kasjan wypuszcza maczetę. Przez chwilę patrzy na ciebie z niedowierzaniem, potem pada. Armata. Na polanie ktoś przestaje oddychać, bo widział, co zrobiłaś.",
              winFx: { fear: 3, kills: 1, hp: -10, sponsors: 1, flags: ["kasjan_dead"] },
              winNext: "forest_edge",
              loseText: "Kasjan trafia cię płazem w skroń. Świat zapada się na chwilę w biel. Turlasz się za skrzynię i uciekasz na czworakach, a jego śmiech goni cię jeszcze długo.",
              loseFx: { fear: -1 },
              loseNext: "forest_edge",
            },
          },
          {
            weight: yesFlag("kasjan_dead"),
            text: "Kaja nawet nie przyspiesza. Pewność siebie ma wypisaną na twarzy.",
            combat: {
              enemy: KAJA,
              winText: "Kaja wpatruje się w ciebie, jakby próbowała zapamiętać twarz tej, która ją pokonała. Potem pada. Armata odzywa się trzeci raz w ciągu minuty.",
              winFx: { fear: 3, kills: 1, hp: -10, sponsors: 1, flags: ["kaja_dead"] },
              winNext: "forest_edge",
              loseText: "Kaja trafia cię rękojeścią w brzuch. Zwijasz się z bólu, ale zdążysz uciec między skrzyniami, zanim spróbuje dokończyć.",
              loseFx: { fear: -1 },
              loseNext: "forest_edge",
            },
          },
        ],
      },
      {
        text: "Blefuję — krzyczę, że pierwszy, kto zrobi krok, zginie.",
        hint: "Działa tym lepiej, im bardziej boją się ciebie.",
        outcomes: [
          { weight: (s) => lim(18 + s.fear * 9 + (s.weapon === "axe" || s.weapon === "sword" || s.weapon === "bow" ? 12 : 0)), text: "Twój głos jest zimny jak woda z rzeki. Karierowicz zwalnia, mruży oczy i wreszcie cofa się o krok. W jego uśmiechu coś pęka. Ten dzień zapamięta twoje imię.", fx: { fear: 2, sponsors: 1 }, next: "forest_edge" },
          {
            weight: (s) => 100 - lim(18 + s.fear * 9 + (s.weapon === "axe" || s.weapon === "sword" || s.weapon === "bow" ? 12 : 0)) + (hasFlag(s, "kasjan_dead") ? -100 : 0),
            text: "Kasjan zaczyna się śmiać. Śmiech wypełnia całą polanę. Blef nie zadziałał — a on był w tym lepszy niż ty.",
            combat: {
              enemy: KASJAN,
              winText: "Zadziwiasz samą siebie. Kasjan pada, a jego śmiech urywa się w pół dźwięku.",
              winFx: { fear: 3, kills: 1, hp: -10, flags: ["kasjan_dead"] },
              winNext: "forest_edge",
              loseText: "Nie zdążasz. Maczeta ślizga się po twoim ramieniu. Uciekasz, zostawiając za sobą krew i resztki dumy.",
              loseFx: { fear: -1 },
              loseNext: "forest_edge",
            },
          },
          {
            weight: (s) => (hasFlag(s, "kasjan_dead") ? 100 - lim(18 + s.fear * 9) : 0),
            text: "Kaja unosi brew. Nie jest przestraszona. Jest rozbawiona.",
            combat: {
              enemy: KAJA,
              winText: "Kaja zachwiała się, zaskoczona, że ktoś pokonał ją tak szybko. Armata odzywa się znowu.",
              winFx: { fear: 3, kills: 1, hp: -10, flags: ["kaja_dead"] },
              winNext: "forest_edge",
              loseText: "Trójząb rani cię w udo. Uciekasz, utykając, zanim zdąży dokończyć.",
              loseFx: { fear: -1 },
              loseNext: "forest_edge",
            },
          },
        ],
      },
      {
        text: "Rzucam plecak pod jego nogi i uciekam w las.",
        hint: "Ucieczka za cenę zapasów.",
        outcomes: [
          { weight: 50, text: "Karierowicz kopie plecak z pogardą, ale już nie biegnie za tobą. W tej rzezi i tak jest więcej krwi do zebrania.", fx: { supplies: -1, fear: -1 }, next: "forest_edge" },
          { weight: 30, text: "Nóż trafia cię w plecy, gdy odwracasz się, by uciec. Rana jest płytka, ale pali. Biegniesz dalej, nie oglądając się.", fx: { supplies: -1, hp: -15, fear: -1 }, next: "forest_edge" },
          { weight: 20, text: "Karierowicz łapie plecak i parsknie śmiechem. „Zostawiam cię na później, różyczko!” — woła. Widownia w Kapitolu, jak jeden mąż, wzdycha z zachwytem.", fx: { sponsors: 2, fear: -1 }, next: "forest_edge" },
        ],
      },
    ],
  },

  {
    id: "field_clue",
    title: "Drżące powietrze",
    when: "Dzień 1 · Poranek",
    place: "Skraj areny",
    text: [
      "Przy krawędzi areny, tuż poza zasięgiem rzezi, klęczy ktoś chudy, w za dużej koszulce z numerem 3. Przytyka dłoń do powietrza, które drży jak woda, a w drugiej trzyma cienki drut. Z niewidzialnej ściany sypią się iskry.",
      "To Leon. Ten sam, który szeptał ci przy stanowisku z linami, że każda klatka ma ściany. Podnosi głowę i rumieni się, jakby przyłapano go na czymś o wiele bardziej intymnym niż majstrowanie przy polu siłowym.",
      "— Sylwia — szepcze. — Jeśli ktoś nas zobaczy…",
    ],
    choices: [
      {
        text: "Podchodzę i proponuję sojusz.",
        hint: "Ciepło. Serca widowni będą kochały ten moment.",
        outcomes: [
          { weight: 45, text: "Leon uśmiecha się tak, jakby ktoś zapalił latarnię w ciemnym pokoju. „Mam to — zwój przewodu z rogu. Przyda się.” Wciska ci do ręki drut, a potem łapie za nadgarstek na krótką chwilę, jakby nie chciał puścić. Gdzieś w Kapitolu rozlega się westchnienie.", fx: { addAlly: "leon", flags: ["met_leon", "wire"], sponsors: 3, rebel: 1 }, next: "forest_edge" },
          { weight: 30, text: "Leon drży, ale się zgadza. „Tylko… nie zostawiaj mnie, dobrze?” Obiecujesz. Rozpoczyna się pierwszy dzień przyjaźni, w którym więcej jest ciszy niż słów, a każde z was patrzy w inną stronę, żeby ukryć uśmiech.", fx: { addAlly: "leon", flags: ["met_leon"], sponsors: 2 }, next: "forest_edge" },
          { weight: 25, text: "Leon odskakuje, wyraźnie przerażony. „Nie… nie mogę. Jeszcze nie.” Znika w zaroślach ze zwojem drutu pod pachą. Widownia wzdycha — niedokończona historia jest najlepsza.", fx: { flags: ["met_leon"], sponsors: 1 }, next: "forest_edge" },
        ],
      },
      {
        text: "Zabieram mu plecak i odchodzę.",
        hint: "Zimne. Skuteczne. Ale nie w twoim stylu…",
        outcomes: [
          { weight: 100, text: "Leon nie broni się. Patrzy tylko na ciebie z takim zawodem, że przez chwilę masz ochotę oddać plecak i przeprosić. Nie robisz tego. Odchodzisz z jedzeniem i cieniem na sercu. Kapitol nie lubi, gdy zimno kogoś krzywdzi bez powodu.", fx: { supplies: 2, fear: 2, sponsors: -2, flags: ["met_leon", "robbed_leon"] }, next: "forest_edge" },
        ],
      },
      {
        text: "Kiwam głową i zostawiam go w spokoju.",
        hint: "Może spotkacie się później.",
        outcomes: [
          { weight: 100, text: "Leon odprowadza cię wzrokiem. „Do zobaczenia — w lepszym miejscu” — szepcze, ale nie wiesz, czy mówi do ciebie, czy do siebie. Odchodzisz w stronę lasu, a jego iskry gasną jedna po drugiej.", fx: { flags: ["saw_leon"], rebel: 0 }, next: "forest_edge" },
        ],
      },
    ],
  },

  {
    id: "river_run",
    title: "Rzeka lodowata jak zęby zimy",
    when: "Dzień 1 · Przedpołudnie",
    place: "Brzeg rzeki",
    text: [
      "Rzeka płynie między cierniowymi zaroślami z szumem, który zagłusza nawet armaty. Na jej brzegu róże kwitną na biało — jak te, które prezydent Snow zostawia w pokojach skazańców.",
      "Za sobą słyszysz kroki. Lekkie, szybkie, wyćwiczone. Ktoś cię śledzi od samego rogu.",
    ],
    choices: [
      {
        text: "Przeprawiam się przez rzekę.",
        outcomes: [
          { weight: 60, text: "Lodowata woda gryzie łydki, ale przeprawa się udaje. Po drugiej stronie wycierasz twarz i ruszasz dalej, zostawiając tropiciela za plecami.", next: "forest_edge" },
          { weight: 25, text: "Nurt wyrywa ci plecak z ramienia. Walczysz z rzeką, a w końcu udaje ci się wyciągnąć jedynie połowę zapasów.", fx: { hp: -10, supplies: -1 }, next: "forest_edge" },
          { weight: 15, text: "Z wody wyłania się ciężki, śliski kamień — a na nim mała, szara figurka z nożem. Tropiciel dogonił cię.", next: "wren_encounter" },
        ],
      },
      {
        text: "Chowam się w trzcinach i czekam na tego, kto mnie goni.",
        hint: "Kontrola nad sytuacją.",
        outcomes: [
          { weight: 100, text: "Trzciny kołyszą się ciężko. Czekasz, wstrzymując oddech, aż w przerwie między pnączami pojawia się zwinna sylwetka dziewczyny o lisim spojrzeniu.", next: "wren_encounter" },
        ],
      },
      {
        text: "Biegnę dalej, nie oglądając się.",
        outcomes: [
          { weight: 70, text: "Kroki cichną, tracą cię z oczu. Albo odpuściły, albo czekają na lepszy moment. Las gęstnieje.", fx: { fear: -1 }, next: "forest_edge" },
          { weight: 30, text: "Biegniesz tak szybko, że nie widzisz cierniowego pnącza ukrytego w trawie. Przewracasz się i rozcinasz dłoń.", fx: { hp: -12 }, next: "forest_edge" },
        ],
      },
    ],
  },

  {
    id: "wren_encounter",
    title: "Lisie spojrzenie",
    when: "Dzień 1 · Południe",
    place: "Zarośla cierni",
    text: [
      "Przed tobą staje drobna dziewczyna z Dystryktu 5. Wren — czujna, szybka, z włosami związanymi sznurkiem z plecaka jakiegoś trybuta. Trzyma nóż w sposób, który mówi, że wie, jak go używać, i że nie ma zamiaru udowadniać tego na próżno.",
      "— Nie jestem Karierowiczką — mówi cicho. — Nie jestem też twoim wrogiem. Ale ten ogród zabija każdego, kto idzie sam.",
      "Jej oczy nie mrugają. Może mówi prawdę. Może jest po prostu bardzo dobra w kłamstwie.",
    ],
    choices: [
      {
        text: "Proponuję sojusz.",
        hint: "Zaufanie to ryzyko. Ale samotność też.",
        outcomes: [
          { weight: 50, text: "Wren przez chwilę mierzy cię wzrokiem, a potem opuszcza nóż. „Dobrze. Wiem, gdzie rosną jadalne korzenie. I wiem, których róż nie wolno wąchać.” Pierwszy raz od rana oddychasz spokojniej.", fx: { addAlly: "wren", supplies: 1, sponsors: 1, flags: ["met_wren"] }, next: "forest_edge" },
          { weight: 25, text: "Wren uśmiecha się zbyt szybko. Kiedy odwracasz wzrok, jej palce już są w twoim plecaku. Znika między cierniami, zabierając połowę zapasów i resztki zaufania.", fx: { supplies: -1, fear: -1, flags: ["met_wren"] }, next: "forest_edge" },
          {
            weight: 25,
            text: "Wren rzuca się na ciebie z nożem szybciej, niż mrugniesz. To była pułapka, a ty weszłaś w nią z otwartymi ramionami.",
            combat: {
              enemy: WREN,
              winText: "Wren pada na kolana, zaskoczona. „Nigdy się nie spodziewałam, że tak szybko…” — szepcze. Odchodzisz bez odwracania głowy. Nie wiesz, czy żałujesz.",
              winFx: { fear: 2, kills: 1, hp: -8, flags: ["wren_dead"] },
              winNext: "forest_edge",
              loseText: "Nóż Wren trafia cię w ramię. Przewracasz ją na ziemię i uciekasz, a ona gwiżdże za tobą pogardliwie.",
              loseFx: { fear: -1 },
              loseNext: "forest_edge",
            },
          },
        ],
      },
      {
        text: "Atakuję pierwsza.",
        hint: "Strach działa na ludzi. A na trybutów szczególnie.",
        outcomes: [
          {
            weight: 100,
            text: "Rzucasz się do przodu, zanim zdąży cokolwiek powiedzieć. Wren odskakuje z niezwykłą lekkością.",
            combat: {
              enemy: WREN,
              winText: "Wren osuwa się na ziemię. Armata. Nie czujesz triumfu — czujesz zimno. Ale inni trybuci też słyszą strzał i zapamiętują.",
              winFx: { fear: 3, kills: 1, hp: -8, sponsors: -1, flags: ["wren_dead"] },
              winNext: "forest_edge",
              loseText: "Wren jest szybsza niż myślałaś. Nóż muska ci ramię, a ona znika między cierniami, zanim zdążysz zareagować.",
              loseFx: { fear: -1 },
              loseNext: "forest_edge",
            },
          },
        ],
      },
      {
        text: "Pokazuję broń i każę jej odejść.",
        hint: "Działa tylko wtedy, gdy się ciebie boją.",
        outcomes: [
          { weight: (s) => lim(15 + s.fear * 10 + (s.weapon !== "fists" ? 15 : 0)), text: "Wren patrzy na twoją broń, potem na twoją twarz, i cofa się o krok. „Jak sobie chcesz, drwalko.” Znika w zaroślach, a ty wiesz, że zapamięta, kogo ma unikać.", fx: { fear: 2 }, next: "forest_edge" },
          {
            weight: (s) => 100 - lim(15 + s.fear * 10 + (s.weapon !== "fists" ? 15 : 0)),
            text: "Wren nawet nie mruga. „Wolałabym nie” — mówi tylko, a w jej dłoni błyska nóż.",
            combat: {
              enemy: WREN,
              winText: "Wren pada, a razem z nią cichnie ostatnia nić zaufania, jaką ten ogród jeszcze utrzymywał.",
              winFx: { fear: 2, kills: 1, hp: -8, flags: ["wren_dead"] },
              winNext: "forest_edge",
              loseText: "Nóż Wren świśnie ci obok ucha. Odskakujesz i uciekasz, a ona znika w cierniach.",
              loseFx: { hp: -6, fear: -1 },
              loseNext: "forest_edge",
            },
          },
        ],
      },
    ],
  },

  {
    id: "forest_edge",
    title: "Po rzezi",
    when: "Dzień 1 · Popołudnie",
    place: "Las różanych pnączy",
    text: (s) => [
      "Cisza po bitwie jest głośniejsza niż sama bitwa. Armata odzywała się dziś już kilka razy — każdy wystrzał to czyjeś imię, czyjś Dystrykt, czyjaś matka płacząca przed kamerą.",
      s.hp < 60
        ? "Ból pulsuje w ranach. Jeśli się teraz nie zatrzymasz, ogród zrobi to za ciebie."
        : "Jesteś cała, wystarczająco silna, żeby iść dalej. Ale wiesz, że jedna chwila nieuwagi wystarczy.",
      "Słońce świeci przez szkarłatne płatki i barwi ziemię na różowo. Wygląda jak sen z cukierkowego Kapitolu. Tylko że w tym śnie ktoś już nie żyje.",
    ],
    choices: [
      {
        text: "Szukam wody i jedzenia.",
        outcomes: [
          { weight: 55, text: "Znajdujesz strumyk, który spływa z klifu, i kępę jadalnych korzeni. Pijesz tak łapczywie, że aż boli.", fx: { supplies: 2, hp: 5 }, next: "night1" },
          { weight: 25, text: "Wąchasz kwiat, który wygląda na niewinny. Świat zaczyna wirować. Cudem trzeźwiejesz, zanim ogród zrobi z ciebie nawóz.", fx: { hp: -15, supplies: 1 }, next: "night1" },
          { weight: 20, text: "Nie znajdujesz wody. Kamienie są suche, a róże zdają się z ciebie drwić. Idziesz dalej, zaciskając zęby.", fx: { supplies: -1 }, next: "night1" },
        ],
      },
      {
        text: "Wspinam się na drzewo i obserwuję okolicę.",
        hint: "Widownia lubi odważnych.",
        outcomes: [
          { weight: 60, text: "Z góry widzisz kłęby dymu przy rogu, ciemne sylwetki biegnące wzdłuż rzeki i jasne światło kopuły, które w jednym miejscu się załamuje. Zapamiętujesz to miejsce.", fx: { sponsors: 1, rebel: 1 }, next: "night1" },
          { weight: 40, text: "Gałąź trzaska pod twoją stopą. Spadasz z wysokości dwóch pięter, rozcinając ramię o cierń. Ale nikt cię nie widział — chyba że kamery.", fx: { hp: -14, sponsors: 1 }, next: "night1" },
        ],
      },
      {
        text: "Opatruję rany i odpoczywam w ukryciu.",
        hint: "Bezpieczne. Ale czas działa na niekorzyść.",
        outcomes: [
          { weight: 65, text: "Przemywasz rany, rozrywasz rękaw na bandaże i oddychasz. Nikt cię nie znajduje. Kilka godzin spokoju to w tej grze największy luksus.", fx: { hp: 18 }, next: "night1" },
          { weight: 35, text: "Słyszysz kroki. Zamierasz. Kroki mijają cię o kilka metrów. Serce wali ci tak głośno, że boisz się, iż zdradzi cię przed całym ogrodem.", fx: { hp: 8, fear: -1 }, next: "night1" },
        ],
      },
    ],
  },
];
