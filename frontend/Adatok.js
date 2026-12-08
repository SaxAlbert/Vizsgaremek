export const esemenyek = [
  { id: "rapid", club: "Fekete Király Klub", title: "Városi Rapid Kupa", date: "december 11., P 18:00", year: 2026, month: 11, day: 11, location: "Budapest, Klubterem" },
  { id: "team", club: "Fekete Király Klub", title: "Péntek esti csapatverseny", date: "december 16., Sze 19:00", year: 2026, month: 11, day: 16, location: "Online" },
  { id: "open", club: "Belvárosi Sakk-kör", title: "Tavaszi Nyílt Bajnokság", date: "december 23., Sze 10:00", year: 2026, month: 11, day: 23, location: "Szeged, Agóra" },
  { id: "blitz", club: "Fekete Király Klub", title: "Havi Blitz Liga", date: "január 12., K 18:00", year: 2027, month: 0, day: 12, location: "Online" },
];

export const korabbiVersenyek = [
  { club: "Belvárosi Sakk-kör", title: "Téli Klubkupa", date: "november 28., Szo 10:00" },
  { club: "Fekete Király Klub", title: "Csapatbajnoki selejtező", date: "november 14., Szo 18:00" },
];

export const oldalSzovegek = {
  home: {
    eyebrow: "Áttekintés",
    title: "Főmenü",
    description: "A klubjaid által rendezett következő versenyek és a jelentkezéseid egy helyen.",
  },
  profile: {
    eyebrow: "Személyes tér",
    title: "Profil",
    description: "Kezeld a játékosfiókodat, az előzményeidet és a megjelenésedet.",
  },
  club: {
    eyebrow: "Közösségi tér",
    title: "Klub",
    description: "Építs csapatot, hívd meg a játékosokat, és kezeld a klubodat.",
  },
  tournament: {
    eyebrow: "Versenytér",
    title: "Verseny",
    description: "Indíts mérkőzést, állítsd össze a keretet, és kövesd az eseményeket.",
  },
};

export const muveletek = {
  profile: [
    { title: "Felhasználói adatok módosítása", description: "Név, e-mail-cím és játékosazonosító szerkesztése.", fields: [["Teljes név", "text", "Játékos neve"], ["E-mail-cím", "email", "nev@pelda.hu"], ["Játékosazonosító", "text", "SAKK-0001"]] },
    { title: "Versenyelőzmények megtekintése", description: "Korábbi mérkőzések, eredmények és helyezések.", fields: [], result: "A versenyelőzményeid itt jelennek meg, amint befejeztél egy versenyt." },
    { title: "Profil személyre szabása", description: "Megjelenített név és játékosprofil beállítása.", fields: [["Megjelenített név", "text", "Hogyan jelenjen meg a neved?"], ["Bemutatkozás", "textarea", "Mesélj magadról a klubtagoknak."]] },
    { title: "Profil törlése", description: "A profil és a hozzá tartozó adatok végleges törlése.", fields: [["A megerősítéshez írd be: TÖRLÉS", "text", "TÖRLÉS"]], danger: true },
  ],
  club: [
    { title: "Saját klub létrehozása", description: "Adj nevet a klubnak, és indítsd el a közösségedet.", fields: [["Klub neve", "text", "A klub neve"], ["Város", "text", "Budapest"], ["Rövid bemutatkozás", "textarea", "Mutasd be a klubodat."]] },
    { title: "Klubtagok megtekintése", description: "Tekintsd át az aktív tagokat és a szerepköreiket.", fields: [], result: "Fekete Király Klub · 24 aktív tag\n\nKlubvezető — Nagy András\nSzervező — Kovács Dóra\nTag — Szabó Márton" },
    { title: "Kilépés a klubból", description: "Szüntesd meg a jelenlegi klubtagságodat.", fields: [["Megerősítés", "select", "Válassz", ["Kilépek a klubból", "Mégse"]]], danger: true },
    { title: "Játékosok meghívása", description: "Küldj személyes meghívót új csapattagoknak.", fields: [["Játékos e-mail-címe", "email", "nev@pelda.hu"], ["Személyes üzenet", "textarea", "Csatlakozz a klubunkhoz!"]] },
    { title: "Klubon belüli rang adása", description: "Állíts be jogosultságot és rangot a tagoknak.", fields: [["Játékos neve vagy e-mail-címe", "text", "Keresés a tagok között"], ["Klubszerep", "select", "Válassz szerepkört", ["Tag", "Szervező", "Klubvezető"]]] },
  ],
  tournament: [
    { title: "Verseny indítása vagy csatlakozás", description: "Hozz létre új versenyt, vagy lépj be meghívókóddal.", fields: [["Verseny neve", "text", ""], ["Meghívókód", "text", ""]], split: true },
    { title: "Készenléti állapot beállítása", description: "Jelezd a csapatnak, hogy készen állsz a játékra.", fields: [["Állapot", "select", "Válassz állapotot", ["Készen állok", "Szünetet tartok", "Nem vagyok elérhető"]]] },
    { title: "Versenyző játékosok hozzáadása", description: "Állítsd össze az induló játékosok névsorát.", fields: [["Játékos neve vagy azonosítója", "text", "SAKK-0001"], ["Kezdőtábla", "number", "1"]] },
    { title: "Helyettesítő játékosok létrehozása", description: "Adj tartalék játékosokat a versenykerethez.", fields: [["Játékos neve vagy azonosítója", "text", "SAKK-0001"], ["Helyettesített játékos", "text", "Játékos neve"]] },
    { title: "Folyamatban lévő verseny", description: "Kövesd az aktuális állást és a következő fordulót.", fields: [], result: "Nincs folyamatban lévő verseny.\n\nHa csatlakozol vagy elindítasz egy versenyt, itt láthatod az állást és a következő fordulót." },
  ],
};

export const navigaciosElemek = [
  ["home", "01", "Főmenü"],
  ["profile", "02", "Profil"],
  ["club", "03", "Klub"],
  ["tournament", "04", "Verseny"],
];
