import type { GameState, Scene } from "./types";
import { hasAlly, hasFlag } from "./engine";
import { BRENN, KAJA, lim } from "./story1";

const afterLila = (s: GameState) => (hasFlag(s, "met_leon") ? "camp_raid" : "leon_meet");
const afterFire = (s: GameState) => (hasAlly(s, "lila") ? "lila_fate" : "night2");

const wrenBetrays = (s: GameState) => (hasAlly(s, "wren") ? 32 : 0);
const wrenBetrayal = (text: string) => ({
  weight: wrenBetrays,
  text,
  fx: { loseAlly: "wren" as const, supplies: -2, fear: -1 },
  next: "day2_morning",
});

export const DAY2: Scene[] = [
  {
    id: "night1",
    title: "Hymn Kapitolu",
    when: "Dzień 1 · Noc",
    place: "Las, pod kopułą gwiazd z hologramów",
    text: (s) => [
      "Zmierzch spada na ogród nagle, jakby ktoś zgasił światło. Róże zamykają płatki, a ich zapach staje się cięższy, słodszy, niemal duszący. Z nieba płynie hymn Kapitolu, a na sklepieniu kopuły pojawiają się twarze trybutów, którzy dziś zginęli.",
      s.kills > 0
        ? "Wśród nich jest ktoś, kogo ty zabiłaś. Wpatrujesz się w jego twarz zbyt długo i dopiero kiedy znika, orientujesz się, że zaciskasz palce na medalionie."
        : "Wśród nich są dzieci, które znałaś ze zbiórek na dożynkach. Wpatrujesz się w ich twarze i obiecujesz sobie, że nikt nie nazwie tej gry zwykłą rozrywką.",
      "Noc będzie długa. Co robisz?",
    ],
    choices: [
      {
        text: "Rozpalam małe ognisko.",
        hint: "Ciepło i światło. Ale i widoczność.",
        outcomes: [
          { weight: (s) => 10 + s.sponsors * 7, text: "Płomień jest ledwo wielkości dłoni, ale ktoś w Kapitolu uznał go za romantyczny. Spadochron ląduje u twoich stóp: butelka wody, bandaże i krótka karteczka — „Dla naszej Róży.”", fx: { hp: 15, supplies: 1, sponsors: 1 }, next: "day2_morning" },
          { weight: 35, text: "Ogień grzeje ci dłonie i na krótką chwilę przypomina dom. Nikt nie przychodzi. Zasypiasz niespokojnie, ale zasypiasz.", fx: { hp: 10 }, next: "day2_morning" },
          {
            weight: 22,
            text: "Płomień przyciąga kogoś. Szelest w krzakach, ciężki oddech, błysk stali. To nie jest ktoś, kto chce się ogrzać.",
            combat: {
              enemy: BRENN,
              winText: "Pada u twoich stóp. Przez chwilę klęczysz obok niego, nie wiedząc, co czuć. Potem gasisz ogień i czekasz do świtu.",
              winFx: { fear: 2, kills: 1, hp: -6 },
              winNext: "day2_morning",
              loseText: "Rzuca się na ciebie, ale w ostatniej chwili cofa się, jakby coś go przestraszyło. Znika w mroku. Zostawia ci krwawiącą dłoń i ostrzeżenie: nie rozpalaj więcej ognia.",
              loseFx: { hp: -10, fear: -1 },
              loseNext: "day2_morning",
            },
          },
          wrenBetrayal("Budzisz się przed świtem. Ogień dogasa. Wren zniknęła razem z połową zapasów. Zostawiła ci tylko jeden suchar i cień zazdrości."),
        ],
      },
      {
        text: "Nocuję na drzewie, bez ognia.",
        hint: "Bezpiecznie, ale zimno.",
        outcomes: [
          { weight: 55, text: "Gałęzie kołyszą się delikatnie jak kołyska. Ściskasz medalion i, ku własnemu zdziwieniu, zasypiasz. Gdzieś niedaleko odzywa się cichy świergot ptaka — cztery nuty, powtarzające się w kółko.", fx: { hp: 8, flags: ["heard_lila"] }, next: "day2_morning" },
          { weight: 20, text: "Zapach róż jest zbyt słodki. Śnią ci się pożary, ojciec, który woła z lasu. Budzisz się z pulsującą głową.", fx: { hp: -8 }, next: "day2_morning" },
          { weight: (s) => 8 + s.sponsors * 4, text: "Przed świtem na gałęzi obok ląduje srebrny spadochron: kawałek chleba, jeszcze ciepły, i maleńki przypięty do niego liścik: „Trzymaj się.”", fx: { hp: 10, supplies: 1, sponsors: 1 }, next: "day2_morning" },
          wrenBetrayal("Budzisz się rano i widzisz puste miejsce na gałęzi obok. Wren zniknęła. Razem z nią plecak z jedzeniem. „Nie ufaj nikomu” — wyryła nożem na korze drzewa."),
        ],
      },
      {
        text: "Czuwam i wpatruję się w niebo, w którym migotają twarze zabitych.",
        hint: "Pamięć to też broń.",
        outcomes: [
          { weight: 50, text: "Patrzysz na hologramy. Gdy hymn cichnie, na chwilę widzisz coś, co nie powinno tu być: cienką, pionową rysę w kopule, jak szew. Ktoś w Kapitolu tego nie dopatrzył.", fx: { rebel: 1, sponsors: 1 }, next: "day2_morning" },
          { weight: 50, text: "Nie zasypiasz ani na chwilę. Rano czujesz się, jakby ktoś wyssał z ciebie szpik — ale żyjesz, a wokół ciebie wszystko jest jeszcze na swoim miejscu.", fx: { hp: -5 }, next: "day2_morning" },
        ],
      },
    ],
  },

  {
    id: "day2_morning",
    title: "Drugi poranek",
    when: "Dzień 2 · Rano",
    place: "Ogród Szkarłatnych Róż",
    text: (s) => [
      "Róże otwierają się powoli, jakby ktoś zwijał ze sceny ciężką kurtynę. W powietrzu unosi się delikatny, różowy pył, który osiada ci na włosach i ramionach. Ogród jest piękny. Tym piękniejszy, im bardziej wie, że za chwilę znów będzie krwawił.",
      s.supplies <= 1
        ? "Brzuch ci się skręca z głodu, a wargi pękają od suchości. Zaczynasz rozumieć, dlaczego dystrykty nazywają to Głodowymi Igrzyskami."
        : "Masz jeszcze trochę jedzenia i wody, ale ogród ma dużo cierpliwości.",
      "W oddali słychać dźwięk sprzed świtu: cztery nuty, powtarzane przez jakiegoś ptaka. Z drugiej strony dociera dym z obozu Karierowiczów. Dokąd?",
    ],
    choices: [
      {
        text: "Idę wzdłuż rzeki, wsłuchując się w cztery nuty.",
        hint: "Ciekawość. Może ktoś potrzebuje pomocy.",
        outcomes: [{ weight: 100, text: "Melodia prowadzi cię przez wilgotny, mglisty las. Z każdym krokiem brzmi wyraźniej — jakby ktoś śpiewał ją tylko dla ciebie.", next: "lila_scene" }],
      },
      {
        text: "Wspinam się na klify, żeby zobaczyć całą arenę.",
        hint: "Wiedza to władza.",
        outcomes: [
          { weight: 50, text: "Z klifu widzisz całą arenę jak makietę: rzekę, Róg, obóz Karierowiczów. A tam, gdzie kończy się horyzont, powietrze faluje dziwnym, srebrzystym blaskiem. Sieć. Im dłużej patrzysz, tym wyraźniej widzisz jej węzły.", fx: { rebel: 1 }, next: "lila_scene" },
          { weight: 30, text: "Wspinaczka jest łatwa, a na szczycie znajdujesz wgłębienie skalne z kilkoma owocami i butelką wody — ślad po kimś, kto tu był przed tobą.", fx: { supplies: 2 }, next: "lila_scene" },
          { weight: 20, text: "Skała osypuje się pod twoimi dłońmi. Zjeżdżasz kilka metrów w dół, rozdzierając ręce i ramię. Boli, ale żyjesz.", fx: { hp: -18 }, next: "lila_scene" },
        ],
      },
      {
        text: "Podkradam się pod obóz Karierowiczów.",
        hint: "Ryzykowne — i być może decydujące.",
        outcomes: [{ weight: 100, text: "Idziesz ostrożnie, kryjąc się za zarośniętymi głazami. Zapach ogniska miesza się z zapachem róż. Obóz jest coraz bliżej.", next: "camp_raid" }],
      },
    ],
  },

  {
    id: "lila_scene",
    title: "Cztery nuty",
    when: "Dzień 2 · Przedpołudnie",
    place: "Mgliste gaje",
    text: (s) => [
      hasFlag(s, "heard_lila")
        ? "Poznajesz melodię — to ta sama, którą słyszałaś nocą. Teraz brzmi tuż nad tobą."
        : "Cztery nuty, tak proste, że mogłyby być dziecięcą kołysanką. Odbijają się od pni i wracają do ciebie echem.",
      "W koronie drzewa, wśród różowych gałęzi, siedzi drobna dziewczynka z Dystryktu 11. Lila. Ma dwanaście lat, bose stopy i oczy poważne jak u kogoś, kto już zbyt wiele widział. Patrzy na ciebie, na twoją broń, i znowu na twoją twarz.",
      "Na gałęzi obok niej leżą owoce. Wokół jej nadgarstka jest oplątana nitka z koralikiem w kształcie serca. Kiedy dostrzega twój wzrok, szybko chowa rękę za plecami.",
    ],
    choices: [
      {
        text: "Odpowiadam jej tą samą melodią i szeptem wołam, żeby zeszła.",
        hint: "Delikatność. Widownia pokocha ten moment.",
        outcomes: [
          { weight: 70, text: "Lila odpowiada czterema nutami, a potem schodzi po gałęziach lekko jak wiewiórka. „Wiem, gdzie są Karierowicze. I wiem, jak od nich uciekać.” Uśmiecha się nieśmiało. Pierwszy raz od dożynek ktoś uśmiecha się do ciebie bez strachu.", fx: { addAlly: "lila", supplies: 1, sponsors: 2, rebel: 1, flags: ["met_lila"] }, next: afterLila },
          { weight: 30, text: "Lila kręci głową i ucisza cię gestem. „Nie dzisiaj” — szepcze. Zostawia na gałęzi kilka owoców i znika w koronach. Zbierasz je ze ściśniętym gardłem.", fx: { supplies: 1, sponsors: 1, flags: ["met_lila"] }, next: afterLila },
        ],
      },
      {
        text: "Odkładam topór na ziemię i podchodzę do drzewa z pustymi rękami.",
        hint: "Zaufanie wymaga odwagi.",
        outcomes: [
          { weight: 60, text: "Lila patrzy, jak odkładasz broń. Po chwili schodzi i bez słowa kładzie ci w dłoń koralik na nitce. „Na szczęście.” Brzmi to jak przysięga.", fx: { addAlly: "lila", sponsors: 3, rebel: 1, supplies: 1, flags: ["met_lila"] }, next: afterLila },
          { weight: 40, text: "Lila nie schodzi. „Nie ufam nikomu, kto ma ręce” — mówi i wspina się wyżej. Zostajesz pod drzewem z pustymi rękami i dziwnym uczuciem, że coś ci umknęło.", fx: { sponsors: 1, flags: ["met_lila"] }, next: afterLila },
        ],
      },
      {
        text: "Ignoruję ją. To może być pułapka.",
        hint: "Rozsądek albo okrucieństwo.",
        outcomes: [
          { weight: 85, text: "Przechodzisz pod drzewem, nie podnosząc wzroku. Czujesz na plecach jej spojrzenie. Z każdym krokiem robi się cichsza, aż melodia całkiem znika. Jest coś gorszego niż pułapka — pustka po czymś, czego nie spróbowałaś.", fx: { fear: 1, sponsors: -1 }, next: afterLila },
          { weight: 15, text: "Ledwo mijasz drzewo, a coś świszcze ci koło ucha. Strzałka. Wystrzelił ją ktoś ukryty w krzakach. Lila krzyczy ostrzeżenie, ale to ty uciekasz — a ona zostaje.", fx: { hp: -10, flags: ["met_lila"] }, next: afterLila },
        ],
      },
    ],
  },

  {
    id: "leon_meet",
    title: "Cichy trzask",
    when: "Dzień 2 · Południe",
    place: "Ruiny kamiennego mostu",
    text: [
      "Zza zwalonego łuku mostu dobiega cichy trzask i syk. Przekradasz się, gotowa do ciosu — i zamierasz. Leon z Dystryktu 3 klęczy przy ścianie z kamienia, który faluje tak, jakby był zrobiony z wody. W jednej ręce ma drut, w drugiej coś, co przypomina poskładany z zapasów obwód.",
      "— To nie powinno tak działać — mruczy do siebie. Dopiero po chwili czuje twój cień i podnosi głowę. Jest blady, ma rozcięte kłykcie i oczy, w których szybko pojawia się coś, czego nie umiesz nazwać. Ulga? Radość?",
      "— Sylwia? Myślałem, że już cię… — urywa. Nie kończy zdania.",
    ],
    choices: [
      {
        text: "Siadam obok niego i pytam, co robi.",
        hint: "Ciepło, zaufanie. Może więcej.",
        outcomes: [
          { weight: 45, text: "Leon opowiada o sieci, o węzłach, o słabym punkcie kopuły. Mówi szybko, jakby bał się, że ktoś przerwie. A potem wręcza ci zwój przewodu. „Gdyby kiedyś trzeba było… A tobie zaufam.” Policzki ma czerwone jak róże wokół.", fx: { addAlly: "leon", flags: ["met_leon", "wire"], sponsors: 3, rebel: 1 }, next: "camp_raid" },
          { weight: 35, text: "Leon zgadza się z cichym śmiechem. „Nie jestem bohaterem” — mówi. „Ale jestem uparty.” Od tej chwili nie musisz iść samotnie.", fx: { addAlly: "leon", flags: ["met_leon"], sponsors: 2 }, next: "camp_raid" },
          { weight: 20, text: "Leon odsuwa się, jakby się oparzył. „Przepraszam… nie mogę. Nie teraz.” Przez chwilę stoicie naprzeciw siebie w ciszy, a potem on znika w zaroślach.", fx: { flags: ["met_leon"], sponsors: 1 }, next: "camp_raid" },
        ],
      },
      {
        text: "Zabieram mu plecak. Muszę przetrwać.",
        outcomes: [
          { weight: 100, text: "Leon nie protestuje. Patrzy na ciebie bez złości, ze smutkiem, który boli bardziej niż krzyk. Zabierasz zapasy i odchodzisz. Za plecami cicho, jakby ogród też wstrzymał oddech.", fx: { supplies: 2, fear: 2, sponsors: -2, flags: ["met_leon", "robbed_leon"] }, next: "camp_raid" },
        ],
      },
      {
        text: "Kiwam głową i mijam go bez słowa.",
        outcomes: [
          { weight: 100, text: "Czujesz jego wzrok na plecach. Przez chwilę masz ochotę się odwrócić. Nie robisz tego. Ogród jest zbyt okrutny, żeby pozwalać sobie na czułość.", fx: { flags: ["met_leon"] }, next: "camp_raid" },
        ],
      },
    ],
  },

  {
    id: "camp_raid",
    title: "Obóz Karierowiczów",
    when: "Dzień 2 · Popołudnie",
    place: "Polana pod białymi różami",
    text: (s) => [
      "Obóz Karierowiczów rozbito na polanie pełnej białych róż, tak pięknej, że aż chce się wierzyć w pokój. Na stosie pod płachtą leżą zapasy: skrzynie, worki z jedzeniem, szklane butle z wodą — wszystko, co udało im się zabrać z Rogu.",
      hasFlag(s, "kasjan_dead")
        ? "Przy ognisku siedzi Draven. Sam, z kamienną twarzą i mieczem na kolanach. Jest teraz bardziej niebezpieczny niż wcześniej — żałoba po przyjacielu zrobiła z niego burzę."
        : "Przy ognisku siedzą Draven i Kasjan. Śmieją się cicho. Odpoczywają po porannych łowach jak lwy po pierwszym udanym polowaniu.",
      "Wystarczyłby jeden wybuch, jedna iskra, żeby ten obóz zniknął. Ale ktoś jest zawsze na warcie.",
    ],
    choices: [
      {
        text: "Niszczę ich zapasy — podpalam skrzynie z daleka.",
        hint: "Najodważniejszy ruch tego dnia. Strach i iskra buntu.",
        outcomes: [
          { weight: (s) => lim(40 + (s.weapon === "bow" ? 20 : 0) + (hasAlly(s, "leon") ? 15 : 0) + (hasAlly(s, "lila") ? 10 : 0)), text: "Płonąca gałąź ląduje na stosie skrzyń. Ogień wpełza w worki z jedzeniem, a potem w suche sznury. Draven wrzeszczy rozkazy, ale jest za późno. Cały obóz płonie, jakby ktoś zdarł z niego skórę. Widownia ryczy z zachwytu.", fx: { fear: 3, rebel: 1, sponsors: 2 }, next: "gamemaker_fire" },
          {
            weight: 28,
            text: "Ktoś cię dostrzega. Okrzyk, bieg, błysk stali. Ogień dopiero zaczyna lizać skrzynie, a ty już masz za plecami przeciwnika.",
            combat: {
              enemy: KAJA,
              winText: "Kaja pada na trawę. Za nią płonie obóz. Jeszcze długo widownia w Kapitolu będzie komentować, jak spokojnie odwróciłaś się plecami do płomieni.",
              winFx: { fear: 3, kills: 1, hp: -10, rebel: 1, sponsors: 2, flags: ["kaja_dead"] },
              winNext: "gamemaker_fire",
              loseText: "Kaja zrzuca cię w trawę i krzyczy po resztę. Ledwo uciekasz, a obóz — tylko nadpalony — stoi dalej. Zostawiasz za sobą swąd spalenizny i uczucie porażki.",
              loseFx: { hp: -16, fear: -1 },
              loseNext: "gamemaker_fire",
            },
          },
          { weight: 20, text: "Płomień wymyka się spod kontroli i zahacza o twoje ramię. Uciekasz, a za tobą wybucha pożar, który nawet Organizatorzy uznają za wystarczająco efektowny.", fx: { hp: -15, fear: 2, rebel: 1, sponsors: 1 }, next: "gamemaker_fire" },
        ],
      },
      {
        text: "Podsłuchuję ich plany.",
        hint: "Wiedza przed siłą.",
        outcomes: [
          { weight: 60, text: "Z ukrycia słyszysz, jak Draven mówi o planach na wieczór. Co ważniejsze, wyrywa mu się jedno zdanie: „Nienawidzę tych pieprzonych cierni. Od dziecka.” Zapamiętujesz to.", fx: { sponsors: 1, flags: ["thorn_fear"] }, next: "gamemaker_fire" },
          {
            weight: 25,
            text: "Zbyt blisko. Zbyt długo. Ktoś odwraca głowę i patrzy prosto w krzaki, w których się chowasz.",
            combat: {
              enemy: KAJA,
              winText: "Kaja pada, zanim zdąży krzyknąć. Zabierasz z jej pasa nóż i znikasz.",
              winFx: { fear: 2, kills: 1, hp: -10, flags: ["kaja_dead"] },
              winNext: "gamemaker_fire",
              loseText: "Rzucasz się do ucieczki. Kaja goni cię przez pół polany, ale w końcu odpuszcza. Zostawia ci zadrapanie i dług.",
              loseFx: { hp: -14, fear: -1 },
              loseNext: "gamemaker_fire",
            },
          },
          { weight: 15, text: "Słyszysz tylko śmiechy i pijackie opowieści o domu. Nic z tego, co by się przydało. Wycofujesz się, nie niepokojąc nikogo.", next: "gamemaker_fire" },
        ],
      },
      {
        text: "Omijam obóz szerokim łukiem.",
        hint: "Bezpiecznie. Ale co potem?",
        outcomes: [
          { weight: 100, text: "Cofasz się bezszelestnie. Obóz Karierowiczów znika w mgle jak zły sen. Nie wiesz, czy to była mądrość, czy tchórzostwo. Nikt cię nie widział — ani wróg, ani sponsorzy.", fx: { fear: -1 }, next: "gamemaker_fire" },
        ],
      },
    ],
  },

  {
    id: "gamemaker_fire",
    title: "Gniew Organizatorów",
    when: "Dzień 2 · Wieczór",
    place: "Całe pole gry",
    text: [
      "Organizatorzy zaczynają się nudzić. Krzyk, który przetoczył się przez ogród, nie wystarcza im — chcą widowiska.",
      "Pierwsze iskry pojawiają się znikąd. Suche róże zajmują się ogniem, a płomień idzie przez żywopłoty jak przez papier. Niebo robi się pomarańczowe, a powietrze gęste od dymu. Słyszysz krzyki innych trybutów, trzask, pęknięcia pni. Ogień pędzi prosto na ciebie.",
    ],
    choices: [
      {
        text: "Biegnę do rzeki.",
        outcomes: [
          { weight: 60, text: "Skaczesz do wody w ostatniej chwili. Lodowata kąpiel przynosi ulgę i ból jednocześnie. Płomienie przesuwają się po brzegu jak rozwścieczone zwierzę, ale cię nie sięgają.", fx: { sponsors: 1 }, next: afterFire },
          { weight: 25, text: "Biegniesz zbyt wolno. Ogień zdąża cię liznąć po plecach, zanim wpadniesz do wody. Wypełzasz na brzeg z poparzoną skórą i płucami pełnymi dymu.", fx: { hp: -18 }, next: afterFire },
          { weight: 15, text: "Zapominasz o nurcie, który ściąga cię pod wodę. Wynurzasz się kilkaset metrów dalej, bez części zapasów, ale żywa.", fx: { hp: -8, supplies: -1 }, next: afterFire },
        ],
      },
      {
        text: "Wspinam się po klifach, nad płomienie.",
        hint: "Wysoko widać więcej.",
        outcomes: [
          { weight: 50, text: "Z klifu widzisz ogień jak morze. A w oddali, na styku pola i nieba, coś błyska. Kopuła nie jest idealna — fale ciepła zostawiają na niej zadrapania. Zapamiętujesz każdy.", fx: { rebel: 1 }, next: afterFire },
          { weight: 50, text: "Skała jest rozgrzana, parzy dłonie. Wspinaczka kosztuje cię sporo, ale z góry jesteś bezpieczna. Dym przysłania ci oczy, gdy ogień niszczy dolinę.", fx: { hp: -14 }, next: afterFire },
        ],
      },
      {
        text: "Szukam sojuszników, żeby uciec razem.",
        hint: "Tylko jeśli masz kogoś obok.",
        show: (s) => s.allies.length > 0,
        outcomes: [
          { weight: 70, text: "Łapiesz kogoś za rękę i biegniecie razem, jak dzieci z książki, które kiedyś czytała ci mama. Przemykacie pod osłoną dymu, a widownia w Kapitolu zaczyna głośno bić brawo.", fx: { sponsors: 2, hp: -8 }, next: afterFire },
          { weight: 30, text: "Dym pożera ślady. Zgubiłaś kogoś z oczu, ale w końcu odnajdujecie się na skraju strumienia, kaszląc i pokryci sadzą.", fx: { hp: -12, sponsors: 1 }, next: afterFire },
        ],
      },
    ],
  },

  {
    id: "lila_fate",
    title: "Sieć w ogniu",
    when: "Dzień 2 · Noc",
    place: "Dymiące gaje",
    text: [
      "Płomienie opadają, zostawiając za sobą zwęglone pnącza i smugi dymu. W tej ciszy słychać cztery nuty — wysokie, przeraźliwie drżące.",
      "Przy zwalonym pniu leży Lila, zaplątana w sieć z liny. Pułapka Dravena. Nad nią stoi on sam, z włócznią w dłoni i zmęczonym, wypranym z emocji spojrzeniem. Patrzy na ciebie i unosi brew, jakbyś była tylko kolejnym punktem w planie dnia.",
    ],
    choices: [
      {
        text: "Biegnę do niej bez namysłu.",
        hint: "Serce kontra rozsądek.",
        outcomes: [
          { weight: 50, text: "Dopadasz sieci i tniesz liny jednym ruchem. Lila chwyta cię za rękę i razem znikacie w dymie, zanim Draven zdąży zrobić krok. Dziewczynka płacze bezgłośnie.", fx: { hp: -10, sponsors: 3, rebel: 1, flags: ["lila_saved"] }, next: "night2" },
          { weight: 50, text: "Za późno. Włócznia Dravena trafia ją, zanim zdążysz zrobić drugi krok. Lila spogląda na ciebie ze zdziwieniem, jakby chciała coś powiedzieć. Cztery nuty urywają się w połowie. Armata odzywa się w ciszy.", fx: { hp: -10, rebel: 2, sponsors: 2, killAlly: "lila", flags: ["lila_dead"] }, next: "lila_flowers" },
        ],
      },
      {
        text: "Rzucam bronią w Dravena, żeby go zatrzymać.",
        hint: "Wymaga broni.",
        show: (s) => s.weapon !== "fists",
        outcomes: [
          { weight: (s) => lim(30 + (s.weapon === "bow" || s.weapon === "knives" ? 25 : 10) + s.fear * 3), text: "Broń świszcze w powietrzu i rani Dravena w ramię. Zatacza się, klnie i znika w dymie. Rozcinasz sieć i Lila wpada ci w ramiona. Wszystko dzieje się tak szybko, że dopiero później zaczynasz drżeć.", fx: { fear: 3, sponsors: 3, rebel: 1, flags: ["lila_saved", "draven_hurt"] }, next: "night2" },
          { weight: (s) => 100 - lim(30 + (s.weapon === "bow" || s.weapon === "knives" ? 25 : 10) + s.fear * 3), text: "Chybiasz o włos. Draven, rozdrażniony, kończy to, co zaczął. Lila zostaje na ziemi, a ty wciąż trzymasz rękę wyciągniętą w jej stronę, jakbyś mogła ją jeszcze złapać.", fx: { rebel: 2, sponsors: 2, killAlly: "lila", flags: ["lila_dead"] }, next: "lila_flowers" },
        ],
      },
      {
        text: "Wołam do Lili cztery nuty, żeby się uwolniła i schowała.",
        outcomes: [
          { weight: 40, text: "Lila otwiera oczy. Powtarza melodię. Z ukrytego w rękawie noża przecina sieć, wyślizguje się między pniami i znika. Draven szaleje. Ty też zaczynasz biec — ale z uśmiechem.", fx: { sponsors: 2, rebel: 1, flags: ["lila_saved"] }, next: "night2" },
          { weight: 60, text: "Draven odwraca się w twoją stronę. Zanim Lila zdąży cokolwiek zrobić, jest po wszystkim. Ostatnią rzeczą, jaką słyszysz, jest odbijająca się od pni melodia — przez ułamek sekundy odpowiada jej jakiś kosogłos.", fx: { rebel: 2, sponsors: 2, killAlly: "lila", flags: ["lila_dead"] }, next: "lila_flowers" },
        ],
      },
    ],
  },

  {
    id: "lila_flowers",
    title: "Kwiaty dla Lili",
    when: "Dzień 2 · Noc",
    place: "Pod zwalonym pniem",
    text: [
      "Draven odchodzi bez słowa. Zostaje cisza, popiół i dziewczynka, która nigdy nie miała wygrać.",
      "Wokół jej ciała rosną ocalałe róże — białe, jakby ogród próbował przeprosić. Z kopuły spływa światło kamer. Gdzieś daleko, w Dystrykcie 11, ludzie patrzą na ten ekran i zaciskają pięści.",
    ],
    choices: [
      {
        text: "Układam wokół niej kwiaty i unoszę trzy palce w stronę kamery.",
        hint: "Gest, który Kapitol nazwie buntem.",
        outcomes: [
          { weight: 100, text: "Układasz płatki jak koronę. Powoli, bez pośpiechu. Potem unosisz trzy palce do ust, a potem w górę — w stronę kopuły. Cisza na arenie jest taka, że słychać, jak ogród oddycha. W Dystrykcie 11 ktoś odpowiada tym samym gestem.", fx: { rebel: 2, sponsors: 2 }, next: "night2" },
        ],
      },
      {
        text: "Nie mam czasu. Idę dalej.",
        outcomes: [
          { weight: 100, text: "Odchodzisz, nie oglądając się. Kamery rejestrują każdy twój krok, ale nie widać na twojej twarzy niczego. Dopiero w nocy, w ciemnościach, medalion wbija ci się w dłoń tak mocno, że zostawia ślad.", fx: { fear: 1, sponsors: -1 }, next: "night2" },
        ],
      },
      {
        text: "Krzyczę w stronę kopuły — do tych, którzy to oglądają.",
        hint: "Bardzo ryzykowne. Bardzo odważne.",
        outcomes: [
          { weight: 55, text: "„Wiecie, co robicie!” — krzyk rozlega się po kopule. Przez chwilę nikt nie odpowiada. Potem, gdzieś wysoko, rozlega się trzask. Organizatorzy odcięli ci dźwięk, ale ludzie w Dystryktach już słyszeli.", fx: { rebel: 3, sponsors: 1, fear: 1 }, next: "night2" },
          { weight: 45, text: "Z nieba spada jaskrawa błyskawica — ostrzeżenie. Chwytasz się za ramię, w którym zostaje czerwona smuga. Ale twoje słowa rozeszły się po ekranach, zanim ktokolwiek zdążył je uciszyć.", fx: { rebel: 3, hp: -20, fear: 1 }, next: "night2" },
        ],
      },
    ],
  },

  {
    id: "night2",
    title: "Druga noc",
    when: "Dzień 2 · Noc",
    place: "Zgliszcza ogrodu",
    text: (s) => [
      "Popiół spada jak śnieg. Wszystko wokół jest czarne i szare, tylko gdzieniegdzie, na zwęglonych pędach, żarzą się ostatnie, różowe płatki. Z nieba znów płynie hymn, a twarze zabitych migoczą na kopule.",
      s.allies.length > 0
        ? "Nie jesteś sama. To zaskakująco duża różnica — nawet jeśli nikt nic nie mówi."
        : "Jesteś sama. Gdyby ktoś zobaczył teraz twoją twarz, nie rozpoznałby w niej dziewczyny, która śmiała się w Kapitolu.",
      "Zostało niewielu trybutów. Kapitol szykuje coś większego. Co robisz tej nocy?",
    ],
    choices: [
      {
        text: "Siadam obok Leona i rozmawiamy do świtu.",
        hint: "Cisza, ciepło i wspólna historia.",
        show: (s) => hasAlly(s, "leon"),
        outcomes: [{ weight: 100, text: "Leon przysuwa się odrobinę bliżej, jakby to było najbardziej odważne, co dziś zrobił. Popiół spada na wasze ramiona, a ogród milknie z szacunkiem.", next: "leon_night" }],
      },
      {
        text: "Rozpalam malutkie ognisko pod osłoną skały.",
        outcomes: [
          { weight: (s) => 10 + s.sponsors * 7, text: "Ognisko ledwo się tli, ale spadochron ląduje tuż obok. W środku jest zupa w termosie, jeszcze ciepła, i wstążka, którą ktoś przywiązał do pokrywki. Różowa.", fx: { hp: 18, supplies: 1, sponsors: 1 }, next: "feast_call" },
          { weight: 55, text: "Ciepło ognia i cisza. Przez chwilę czujesz się prawie bezpiecznie. Przemywasz rany i zasypiasz z ręką na rękojeści.", fx: { hp: 12 }, next: "feast_call" },
          { weight: 20, text: "Dym przyciąga wzrok kogoś niepożądanego, ale zanim zdąży się zbliżyć, cofa się, jakby coś go spłoszyło. Nie wiesz, czy to ty, czy Organizatorzy.", fx: { hp: 4, fear: 1 }, next: "feast_call" },
        ],
      },
      {
        text: "Śpię w koronie drzewa, bez ognia.",
        outcomes: [
          { weight: 60, text: "Wspinasz się wysoko i zawiązujesz się pasem do gałęzi. Noc mija bez zdarzeń. Rano ciało jest sztywne, ale cała jesteś.", fx: { hp: 10 }, next: "feast_call" },
          { weight: 25, text: "Zapach róż jest tej nocy nieznośnie słodki. Śnią ci się usta, które szepczą twoje imię, aż budzisz się, drżąc z zimna.", fx: { hp: -6 }, next: "feast_call" },
          { weight: 15, text: "Nad ranem ktoś przechodzi pod drzewem, szepcząc coś do siebie. Czekasz bez ruchu, aż głos zniknie. Strach staje się twoją tarczą.", fx: { fear: 1 }, next: "feast_call" },
        ],
      },
    ],
  },

  {
    id: "leon_night",
    title: "Gwiazdy za kopułą",
    when: "Dzień 2 · Noc",
    place: "Skalny nawis",
    text: (s) => [
      "Leon opiera się o skałę, a w świetle żaru jego twarz wygląda na starszą, niż jest. Wyciąga z kieszeni kawałek drutu i w kilka sekund skręca go w maleńkie serce. Daje ci je bez słowa, jak ktoś, kto ma dużo myśli, a mało słów.",
      "— Wiem, że to głupie — mówi cicho. — Ale chciałem, żebyś miała coś ode mnie. Nawet jeśli… — urywa. Kapitol z pewnością nagrywa każde słowo. Gdzieś w jego pokojach ktoś wzdycha.",
      hasFlag(s, "wire")
        ? "W twoim plecaku leży zwój przewodów, który od niego dostałaś. Leon spogląda na niego, a potem w górę, ku kopule."
        : "Leon wpatruje się w górę, w miejsce, gdzie gwiazdy kopuły drżą jak źle zawieszone lampki.",
    ],
    choices: [
      {
        text: "Przytulam go mocno. Przez chwilę nie ma żadnej areny.",
        hint: "Serca widowni będą Cię kochały.",
        outcomes: [
          { weight: 100, text: "Nie mówisz nic. Obejmujesz go, a on, po chwili wahania, kładzie głowę na twoim ramieniu. Oddychacie razem, jakby ten oddech miał trwać wiecznie. W Kapitolu ktoś płacze. Sponsorzy, którzy jeszcze rano klepali się po plecach, otwierają portfele.", fx: { sponsors: 3, hp: 12 }, next: "feast_call" },
        ],
      },
      {
        text: "Mówię mu szeptem, że nie możemy sobie na to pozwolić. To tylko gra.",
        hint: "Chłodna głowa. Zimne serce?",
        outcomes: [
          { weight: 100, text: "Leon kiwa głową, ale oczy mu błyszczą. „Wiem. Ale dziękuję, że to powiedziałaś głośno.” Siedzicie obok siebie w milczeniu aż do świtu, każde pilnując innej strony nieba.", fx: { fear: 1, sponsors: -1 }, next: "feast_call" },
        ],
      },
      {
        text: "Pytam go o kopułę. O plan, o którym wspominał na treningu.",
        hint: "Zmiana tematu. Zmiana losu.",
        outcomes: [
          { weight: (s) => (hasFlag(s, "wire") ? 100 : 60), text: "Leon patrzy na ciebie z podziwem, który szybko zamienia się w ekscytację. „Jest taki węzeł — tam, gdzie kopuła łączy się z ziemią. Jeśli ktoś trafi go przewodem naładowanym piorunem z hologramów… cała sieć siądzie.” Szkicuje to patykiem na popiele. „Ale potrzebujemy przewodu. I kogoś, kto trafi.”", fx: { rebel: 2, flags: ["plan", "wire"], sponsors: 1 }, next: "feast_call" },
          { weight: (s) => (hasFlag(s, "wire") ? 0 : 40), text: "Leon mruga, jakbyś zadała pytanie, na które czekał całe życie. „Plan jest, ale potrzebujemy przewodu. Gdzieś na uczcie powinien być. Wiem, że to szaleństwo.”", fx: { rebel: 2, flags: ["plan"], sponsors: 1 }, next: "feast_call" },
        ],
      },
    ],
  },
];
