import type { Enemy, GameState, Scene } from "./types";
import { hasAlly, hasFlag } from "./engine";
import { BRENN, KAJA, lim } from "./story1";

const WOLVES: Enemy = { name: "Cierniste Wilki", power: 6, weapon: "kły i kolce" };

const secretChance = (s: GameState) =>
  lim(25 + s.rebel * 5 + (s.weapon === "bow" ? 15 : 0) + (hasAlly(s, "leon") ? 15 : 0) + s.sponsors * 2 + (hasFlag(s, "plan") ? 8 : 0), 10, 92);

export const DAY3: Scene[] = [
  {
    id: "feast_call",
    title: "Zaproszenie na ucztę",
    when: "Dzień 3 · Świt",
    place: "Ogród Szkarłatnych Róż",
    text: [
      "Nad areną rozlega się głos Organizatora, ciepły i gładki jak aksamit: „Drodzy trybuci. Kapitol zaprasza was na ucztę! Każdy z was potrzebuje czegoś bardzo ważnego — a my mamy to w torbach z numerami waszych dystryktów. Rozdajemy je dziś o świcie, przy Rogu Obfitości.”",
      "To pułapka. Wiesz o tym, tak jak wie każdy, kto widział choć jedne Igrzyska. Uczta to sposób Kapitolu, by zmusić tych, którzy się chowali, do wyjścia na światło.",
      "Z oddali widzisz torby, ustawione w rzędzie na kamiennej polanie. Siódemka lśni jak wiadomość z domu. Trójka — wyglądająca niepozornie — leży niemal na brzegu. Co robisz?",
    ],
    choices: [
      {
        text: "Idę po swoją torbę z numerem 7.",
        hint: "To, czego najbardziej potrzebujesz.",
        outcomes: [
          { weight: 40, text: "Przemykasz przez polanę niczym cień. W torbie czeka ciepły koc, apteczka, żywność i list z jednym słowem: „Wróć.” Pismo mamy. Przez chwilę nie możesz oddychać.", fx: { hp: 20, supplies: 2, sponsors: 1 }, next: "mutts" },
          { weight: 20, text: "W torbie numer 7 leży twój własny topór — ten sam, który zostawiłaś w domu. Ktoś w Kapitolu wiedział, co ci się przyda. Ostrze jest wyczyszczone, a ty zaciskasz palce z cichą wdzięcznością.", fx: { weapon: "axe", supplies: 1, sponsors: 2 }, next: "mutts" },
          {
            weight: 25,
            text: "Ktoś wyskakuje zza Rogu, nim zdążysz sięgnąć po torbę. Kobiece krzyki, rozbłysk stali — to zasadzka.",
            combat: {
              enemy: KAJA,
              winText: "Kaja pada, a ty zgarniasz torbę. Odchodzisz biegiem, nie oglądając się.",
              winFx: { fear: 3, kills: 1, hp: -10, supplies: 2, flags: ["kaja_dead"] },
              winNext: "mutts",
              loseText: "Walka kończy się szybko i boleśnie. Udaje ci się wyrwać z jej rąk i zbiec bez torby, z obitymi żebrami.",
              loseFx: { hp: -15 },
              loseNext: "mutts",
            },
          },
          { weight: 15, text: "Torba jest podłączona do pułapki. Eksplozja rzuca cię na kamień. Udaje ci się jednak wyciągnąć kilka rzeczy z dymu.", fx: { hp: -20, supplies: 1 }, next: "mutts" },
        ],
      },
      {
        text: "Biegnę po torbę z numerem 3 — dla Leona i dla planu.",
        hint: "Nie dla siebie. Dla czegoś większego.",
        show: (s) => !hasFlag(s, "wire") && (hasAlly(s, "leon") || hasFlag(s, "plan")),
        outcomes: [
          { weight: 55, text: "Torba numer 3 jest lekka i dziwnie ciężka zarazem. W środku grube, srebrzyste przewody, szpula miedzi i kartka: „Powodzenia, Trójko.” Ktoś w Kapitolu — może Organizator, może nie — chciał, żebyś to zabrała.", fx: { flags: ["wire"], rebel: 1, sponsors: 1 }, next: "mutts" },
          {
            weight: 25,
            text: "Zaledwie podnosisz torbę, ktoś rzuca się na ciebie z boku. Walka.",
            combat: {
              enemy: BRENN,
              winText: "Pokonany Brenn osuwa się na ziemię. Zabierasz torbę i odchodzisz w stronę dymu.",
              winFx: { flags: ["wire"], rebel: 1, kills: 1, fear: 2, hp: -8 },
              winNext: "mutts",
              loseText: "Brenn wyrywa ci torbę i znika. Zostajesz z posiniaczonym żebrem i pustymi rękami.",
              loseFx: { hp: -12 },
              loseNext: "mutts",
            },
          },
          { weight: 20, text: "Torba wybucha dymem — ale w środku, pod warstwą szarego pyłu, leżą przewody. Z pocałunkiem ognia na dłoniach, ale z nadzieją w sercu, uciekasz.", fx: { flags: ["wire"], rebel: 1, hp: -18 }, next: "mutts" },
        ],
      },
      {
        text: "Zostaję w ukryciu i obserwuję z krzaków.",
        hint: "Nie każda walka jest twoją walką.",
        outcomes: [
          { weight: 55, text: "Z ukrycia widzisz, jak Draven, goniąc kogoś do torby, wpada w pułapkę zastawioną przez innego trybuta. Zostaje trafiony w udo. Krzyczy z wściekłości, ale ucieka. Jest ranny. To zmienia wszystko.", fx: { flags: ["draven_hurt"], sponsors: 1 }, next: "mutts" },
          { weight: 45, text: "Obserwujesz, jak inni walczą o torby. Nie wygląda na to, żeby ktoś wyszedł stąd bez blizny. Gdy hałas cichnie, zostaje tylko dym i brak jakiejkolwiek wygranej dla ciebie. Kapitol jest znudzony twoją ostrożnością.", fx: { sponsors: -1 }, next: "mutts" },
        ],
      },
    ],
  },

  {
    id: "mutts",
    title: "Cierniste Wilki",
    when: "Dzień 3 · Zmierzch",
    place: "Polana pod Rogiem Obfitości",
    text: (s) => [
      "Zmierzch jest czerwony jak wnętrze ust. Organizatorzy mają dość oczekiwania. Z cieni wylewają się stwory, na które nikt nie był gotowy: wilki z kolcami zamiast sierści, długie jak cierniowe żywopłoty, z paszczami pełnymi płatków róż.",
      s.fallen.includes("lila")
        ? "Jednego z nich rozpoznajesz po oczach. Są jasne i smutne — to oczy Lili. Śmieszne, jak okrutnie potrafi być Kapitol. Coś w tobie pęka."
        : "Ich oczy lśnią zielono. Jedno spojrzenie wystarcza, żeby zrozumieć, że ktoś zaprojektował je specjalnie, by cię zabić.",
      "Lądują prosto przed tobą. Cały świat przyspiesza.",
    ],
    choices: [
      {
        text: "Staję do walki.",
        hint: "Tylko odważni przeżywają wilki.",
        outcomes: [
          {
            weight: 100,
            text: "Pierwszy wilk skacze. Pozostałe czekają, jakby podziwiały spektakl.",
            combat: {
              enemy: WOLVES,
              winText: "Wilk pada z wrzaskiem rozdartych kolców. Pozostałe cofają się, a potem znikają w cieniu, jakby ktoś je przywołał. Kapitol milknie — po raz pierwszy od początku Igrzysk.",
              winFx: { fear: 3, sponsors: 3, hp: -15 },
              winNext: "finale",
              loseText: "Kolce rozdzierają ci ramię, a kły muskają bok. Wilki cofają się dopiero, gdy Organizatorzy wyłączają ich pętlę. Zostajesz z krwawiącą raną i wyrokiem.",
              loseFx: { fear: -1 },
              loseNext: "finale",
            },
          },
        ],
      },
      {
        text: "Wspinam się na Róg Obfitości.",
        hint: "Wysoko. Ale nie wszyscy się wspinają równie szybko.",
        outcomes: [
          { weight: 45, text: "Wspinasz się po złotych łukach, a wilki skaczą tuż pod twoimi stopami. Z góry widzisz całą arenę, a pod nogami czujesz zimną stal. Mijają godziny, aż Organizatorzy odwołują watahę.", fx: { sponsors: 1 }, next: "finale" },
          { weight: 30, text: "Pazury rozcinają ci kostkę, gdy podciągasz się na ostatnią półkę. Krew spływa po złoconym metalu, ale jesteś wysoko, a wilki w końcu odpuszczają.", fx: { hp: -22 }, next: "finale" },
          { weight: (s) => (hasAlly(s, "leon") ? 25 : 0), text: "Leon jest za wolny. Wilk łapie go za nogę i ściąga z łuku, zanim zdołasz podać mu rękę. Jego krzyk rozbija się o kopułę. Armata odzywa się tak głośno, że przez chwilę nic nie słyszysz.", fx: { killAlly: "leon", rebel: 2, hp: -8, sponsors: 3 }, next: "finale" },
        ],
      },
      {
        text: "Uciekam do rzeki i próbuję je zgubić w wodzie.",
        outcomes: [
          { weight: 50, text: "Zimna woda zmywa zapach, a nurt niesie cię daleko od polany. Wilki zatrzymują się nad brzegiem, węszą, a potem się wycofują.", fx: { supplies: -1 }, next: "finale" },
          { weight: 50, text: "Wilki są szybsze, niż zakładałaś. Jeden wbija ci kolce w udo, nim zdążysz zanurzyć się w wodzie. Udaje ci się wyrwać, ale zostawiasz za sobą smugę krwi.", fx: { hp: -20, fear: -1 }, next: "finale" },
        ],
      },
    ],
  },

  {
    id: "finale",
    title: "Ostatni taniec na kamieniu",
    when: "Dzień 4 · Świt",
    place: "Szczyt Rogu Obfitości",
    text: (s) => [
      "Głos Organizatora rozbrzmiewa w całej arenie: „Gratulacje, drodzy trybuci! Zostało ich tylko dwoje. Niech los zawsze wam sprzyja — i niech wygra lepszy.”",
      `Przed tobą, na tle czerwonego nieba, stoi Draven. ${hasFlag(s, "draven_hurt") ? "Utyka. Ma zakrwawione udo, ale oczy nadal zimne i uparte." : "Jest cały, wypoczęty i niebezpieczny jak świeżo naostrzona stal."} W jego dłoni błyszczy miecz, a na twarzy nie ma już ani cienia uśmiechu.`,
      s.allies.length > 0
        ? "Obok ciebie stoi ktoś, kto przeżył razem z tobą. To zbyt piękne, żeby było prawdziwe, i zbyt kruche, żeby trwało."
        : "Jesteś sama. Ale nie bezbronna. Medalion na piersi jest ciepły, jakby bił na nim czyjś puls.",
      hasFlag(s, "wire") && s.rebel >= 4
        ? "W plecaku czujesz ciężar przewodów. W głowie powtarzasz słowa Leona: „Każda sieć ma swój węzeł.” Węzeł jest tuż nad wami, w kopule. Wystarczy jedno trafienie."
        : "Wszystko, co zrobiłaś, prowadzi do tej chwili.",
    ],
    choices: [
      {
        text: "Walczę z Dravenem.",
        hint: "Uczciwa walka. Wygrana oznacza koronę.",
        outcomes: [
          {
            weight: 100,
            text: "Draven rusza pierwszy. Stal brzmi o stal. Cały świat zamyka się w kilkunastu ciosach.",
            combat: {
              enemy: { name: "Draven (Dystrykt 1)", power: 7, weapon: "miecz Karierowicza", time: 6 },
              winText: "Draven pada na kolana. Przez chwilę patrzycie na siebie jak dwoje zmęczonych dzieci, które za długo grały w złą grę. Potem on się osuwa. Armata nie potrzebuje już głośności — wszyscy słyszą jej ciszę.",
              winFx: { kills: 1, fear: 3, sponsors: 3 },
              winNext: "end_win",
              loseText: "Miecz Dravena przechodzi przez twoją obronę. Czujesz ciepło, a potem chłód. Niebo robi się wyjątkowo piękne, różowe, jak płatki róży.",
              loseFx: { hp: -100 },
              loseNext: "death_finale",
            },
          },
        ],
      },
      {
        text: "Wyciągam przewód, celuję w kopułę i trafiam w węzeł sieci.",
        hint: "Nie wygrywam — niszczę.",
        show: (s) => hasFlag(s, "wire") && s.rebel >= 4,
        outcomes: [
          { weight: secretChance, text: "Przewód iskrzy w twoich palcach. Przywiązujesz go do strzały lub do rękojeści topora — nie pamiętasz już, co dokładnie. Celujesz w miejsce, które widziałaś z klifu, w rysę w niebie, w szew sieci. Wypuszczasz. Przez ułamek sekundy nic się nie dzieje, a potem cały świat zalewa białe światło.", fx: { rebel: 3 }, next: "end_secret" },
          {
            weight: (s) => 100 - secretChance(s),
            text: "Strzał trafia obok węzła. Kopuła iskrzy, ale nie pęka, a Draven, pozbawiony resztek cierpliwości, rzuca się na ciebie. Musisz stoczyć z nim walkę na śmierć i życie.",
            fx: { hp: -10 },
            combat: {
              enemy: { name: "Draven (Dystrykt 1)", power: 7, weapon: "miecz Karierowicza", time: 6 },
              winText: "Draven upada. Iskry z kopuły sypią się na was jak deszcz. Tak blisko było do czegoś większego.",
              winFx: { kills: 1, fear: 3 },
              winNext: "end_win",
              loseText: "Ostrze trafia cię w bok. Kopuła iskrzy ostatni raz, a potem robi się ciemno.",
              loseFx: { hp: -100 },
              loseNext: "death_finale",
            },
          },
        ],
      },
      {
        text: "Wabię go w cierniowy żywopłot.",
        hint: "Jeśli Draven rzeczywiście boi się cierni…",
        outcomes: [
          {
            weight: (s) => lim(30 + (hasFlag(s, "thorn_fear") ? 35 : 0) + (hasFlag(s, "draven_hurt") ? 10 : 0)),
            text: "Wchodzisz do żywopłotu, jakby to była twoja ucieczka. Draven rusza za tobą — i dopiero kiedy kolce zaczynają się wbijać w jego ramiona, widzisz w jego oczach coś zupełnie dziecięcego: strach. Walczy teraz zaplątany, bezradny i wściekły.",
            combat: {
              enemy: { name: "Draven w cierniach", power: 5, weapon: "miecz Karierowicza", time: 7 },
              winText: "Draven osuwa się wśród ciernistych pnączy. Ostatni raz spogląda na ciebie z niedowierzaniem. Armata odzywa się cicho.",
              winFx: { kills: 1, fear: 3, sponsors: 3 },
              winNext: "end_win",
              loseText: "Draven wyrywa się z pnączy i ciska mieczem. Kolce przeszywają cię razem z jego klingą.",
              loseFx: { hp: -100 },
              loseNext: "death_finale",
            },
          },
          {
            weight: (s) => 100 - lim(30 + (hasFlag(s, "thorn_fear") ? 35 : 0) + (hasFlag(s, "draven_hurt") ? 10 : 0)),
            text: "Draven zatrzymuje się przed żywopłotem i uśmiecha się krzywo. „Myślisz, że jestem głupi?” Wchodzi za tobą bez wahania. Ciernie rwą mu skórę, a on nawet nie mruga. Ta walka będzie ciężka.",
            combat: {
              enemy: { name: "Draven (Dystrykt 1)", power: 8, weapon: "miecz Karierowicza", time: 6 },
              winText: "Wygrywasz. Nie wiesz jak. Draven leży wśród ciernistych pędów. Cisza jest taka, że słychać bicie twojego serca.",
              winFx: { kills: 1, fear: 3, sponsors: 3 },
              winNext: "end_win",
              loseText: "Miecz Dravena kończy tę sprawę szybko. Ostatnim, co widzisz, jest szkarłatne niebo.",
              loseFx: { hp: -100 },
              loseNext: "death_finale",
            },
          },
        ],
      },
    ],
  },

  // ─────────── ZAKOŃCZENIA ───────────
  {
    id: "end_win",
    title: "Zwyciężczyni",
    endingTitle: "Zakończenie I — Ostatnia Trybutka",
    ending: "win",
    when: "Dzień 4 · Wieczór",
    place: "Kapitol",
    text: (s) => [
      "Trąby grają. Z nieba opada hovercraft, a ty, półprzytomna, wciągana jesteś do środka. Ktoś mówi: „Zwyciężczyni Siedemdziesiątych Szóstych Igrzysk Głodowych — Sylwia z Dystryktu 7!” Rozlegają się brawa. Wszystkie wydają się odległe, jakby dobiegały spod wody.",
      s.allies.length > 0
        ? `Cudem przeżył ktoś, na kim ci zależało. ${hasAlly(s, "leon") ? "Leon czeka na ciebie na wyjściu, blady, uśmiechnięty i zdrowy. Drży mu głos, kiedy mówi: „Wiedziałem.”" : "Pamiętasz o nim — i to wystarczy, żeby nie upaść."} Ale Igrzyska nie pytają o to, co chciałabyś zachować.`
        : "Nie ma nikogo, kto by na ciebie czekał. Tylko lśniący Kapitol, który klaszcze, jakby nigdy nic.",
      "Na scenie, w świetle fleszy, prezydent Snow wręcza ci koronę z kwiatów. Uśmiecha się i szepcze tak cicho, że kamery nie wychwytują słów: „Piękna gra, moja droga. Pamiętaj, kto cię w niej umieścił.” Na jego piersi lśni świeża, biała róża.",
      "Wracasz do Dystryktu 7 z domem w prezencie i wspomnieniami, które nie dadzą się z niego wynieść. Mama przytula cię tak mocno, że medalion wbija się w skórę. Później, w nocy, zwijasz się na łóżku i płaczesz bez dźwięku. W lesie, który kochałaś, każde drzewo wygląda teraz jak ktoś, kogo znałaś.",
      "Wygrałaś. A Kapitol już szykuje następne Igrzyska. Ale gdzieś, w ciszy twojego domu, czujesz coś jeszcze — małą iskrę. Zostałaś ostatnia. Może to znaczy, że ktoś musi zacząć opowiadać tę historię inaczej.",
    ],
  },
  {
    id: "death_finale",
    title: "Różowe niebo",
    endingTitle: "Zakończenie II — Cisza po Armacie",
    ending: "death",
    when: "Dzień 4 · Świt",
    place: "Szczyt Rogu Obfitości",
    text: (s) => [
      "Draven stoi nad tobą z mieczem, a w jego oczach nie ma triumfu, tylko ogromne zmęczenie. Kładziesz głowę na kamieniu. Niebo ma kolor róż, które tak znienawidziłaś — ale teraz wygląda prawie czule.",
      "Słyszysz swój ostatni oddech i bicie medalionu o mostek. „Wróć do mnie” — napisała mama. Przepraszasz ją cicho, bo nie dotrzymasz słowa.",
      s.fallen.includes("leon") || hasAlly(s, "leon")
        ? "Gdzieś w tłumie, tam, gdzie Leon nigdy już cię nie zobaczy, słychać jego imię i twoje — wymawiane razem."
        : "Gdzieś daleko, w dystryktach, ktoś wycisza telewizor, żeby nie słyszeć armaty.",
      "Armata odzywa się po raz ostatni. W Dystrykcie 7 mama wyjmuje z szuflady czarną wstążkę. Dziewczyny z lasu zbiorą dla ciebie kwiaty — prawdziwe, a nie te z areny.",
    ],
  },
  {
    id: "death_combat",
    title: "Za wolno",
    endingTitle: "Zakończenie II — Cisza po Armacie",
    ending: "death",
    when: "Dzień ?",
    place: "Ogród Szkarłatnych Róż",
    text: (s) => [
      "Rana jest zbyt głęboka. Ciało odmawia posłuszeństwa, a ogród, który wcześniej wydawał się taki piękny, teraz rozpływa się w różowej mgle.",
      s.kills > 0
        ? "Pamiętasz twarze tych, których pokonałaś. Za chwilę dołączysz do nich na sklepieniu kopuły."
        : "Nikogo nie zabiłaś. Być może to jedyna rzecz, z której możesz być dumna.",
      "Armata strzela raz. W Kapitolu kilka osób wzdycha. W Dystrykcie 7 mama przyciska do piersi chusteczkę z wyhaftowaną różą. W lesie jakiś kosogłos powtarza cztery nuty, a potem milknie.",
    ],
  },
  {
    id: "death_wounds",
    title: "Ogród zwycięża",
    endingTitle: "Zakończenie II — Cisza po Armacie",
    ending: "death",
    when: "Dzień ?",
    place: "Ogród Szkarłatnych Róż",
    text: (s) => [
      "Siły opuszczają cię powoli. Najpierw drętwieją palce, potem ramiona. Kładziesz się na różanym kobiercu, a płatki otulają cię jak kołdra.",
      "Ogród nigdy nie jest tylko ogrodem — mawiał Bram. Ale właśnie teraz, kiedy świat gaśnie, jest najbardziej delikatny. Wyobrażasz sobie, że to zapach drzew z Dystryktu 7, że ojciec woła cię na obiad.",
      hasAlly(s, "leon")
        ? "Leon przyklęka obok i trzyma twoją dłoń. Mówi coś, ale już nie słyszysz. Wiesz tylko, że jest — i że to wystarcza."
        : "Nikt nie trzyma twojej dłoni. Ale w Kapitolu, w setkach domów, ludzie ściszają ekrany, jakby chcieli ci dać odrobinę ciszy.",
      "Armata. Gdzieś daleko powstaje nowy dzień, a w nim — kolejna dziewczyna z Dystryktu 7, która będzie pamiętała imię Sylwii.",
    ],
  },
  {
    id: "end_secret",
    title: "Kosogłos",
    endingTitle: "Zakończenie III (sekretne) — Pęknięta Kopuła",
    ending: "secret",
    when: "Koniec Igrzysk · Początek czegoś innego",
    place: "Dystrykt 13",
    text: (s) => [
      "Światło wypełnia wszystko. Kopuła pęka jak szkło — najpierw cienka linia, potem pajęczyna, potem deszcz iskier, który spada na Ogród Szkarłatnych Róż jak ognisty śnieg. Róże płoną na biało, a potem na złoto. Pierwszy raz od początku Igrzysk niebo jest prawdziwe.",
      "Draven pada na kolana, zasłaniając głowę rękami. W miejscu, gdzie dawniej była kopuła, widać gwiazdy. Prawdziwe. Przez ułamek sekundy cały Panem wstrzymuje oddech — a potem z nieba opada szary, bezznakowy hovercraft, a ktoś z jego pokładu krzyczy: „Kosogłos! Zabierzcie ją!”",
      hasAlly(s, "leon")
        ? "Leon łapie cię za rękę. Śmieje się i płacze jednocześnie. „Mówiłem, że każda klatka ma ściany — a każda ściana ma rysę.” Ciągnie cię na pokład, nie puszczając dłoni ani na sekundę."
        : s.fallen.includes("leon")
          ? "Leon nie jest z tobą. Ale to jego plan zmienił ten dzień — i w huku pękającej kopuły słyszysz jego śmiech. Nie żyje, ale nikt już nie wymówi jego imienia bez dumy."
          : "Nikt nie trzyma twojej dłoni, ale ktoś rzuca ci linę z hovercraftu, a ty łapiesz ją bez zastanowienia.",
      "Budzisz się w szarym korytarzu Dystryktu 13 — pod ziemią, w betonie, w świetle, które nie udaje słońca. Dowódczyni Rhea Vance patrzy na ciebie z uwagą, jak na kogoś, na kogo czekała bardzo długo. „Kapitol mówił, że nas nie ma. A jednak patrz — tyle lat przetrwaliśmy, żeby ktoś w końcu powiedział, że Panem może wyglądać inaczej.”",
      "W Dystrykcie 13 nikt nie wymaga od ciebie uśmiechu do kamery. Dają ci szare ubranie, rozkład dnia wydrukowany na przedramieniu i kubek ciepłej zupy. Na ścianie wisi stary plakat z kosogłosem — z ptakiem, którego Kapitol uznał za porażkę.",
      "W Dystryktach ludzie wychodzą na ulice. Ktoś w Dystrykcie 11 odpowiada na cztery nuty Lili. W Dystrykcie 7 mama, z medalionem w ręku, siada przy ogniu i patrzy w ekran. Pierwszy raz od lat uśmiecha się szeroko. Na biurku prezydenta Snow wazon z białą różą kruszy się w kilka sekund, jakby ktoś zabrał jej wodę.",
      "Nie wygrałaś Igrzysk. Zniszczyłaś arenę. Z dziewczyny z Dystryktu 7 stałaś się iskrą, która już nigdy nie zgaśnie. Nazwą cię Kosogłosem. A ty — wciąż z medalionem w kształcie serca na szyi — zaczynasz tę wojnę z miłości, nie z nienawiści.",
    ],
  },
];
