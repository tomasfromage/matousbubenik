/**
 * Matouš Bubeník — Baseball Profile Data
 * ------------------------------------------------------------
 * Update stats, schedule results, or add a profile photo here.
 * To add a personal photo, place it at ./assets/matous.jpg and set
 * PLAYER_DATA.profile.photoUrl = './assets/matous.jpg';
 */

window.PLAYER_DATA = {
  profile: {
    name: "Matouš Bubeník",
    internationalName: "Matous Bubenik",
    domain: "matousbubenik.com",
    photoUrl: "", // Optional: set to './assets/matous.jpg' to display a photo in the hero card
    instagram: {
      handle: "@buben._1",
      url: "https://www.instagram.com/buben._1/"
    },
    born: "2005-10-28",
    hometown: {
      en: "Prague, Czech Republic",
      cs: "Praha, Česká republika"
    },
    positions: {
      en: "Catcher / Infielder",
      cs: "Catcher / Vnitřní polař"
    },
    batsThrows: "R / R",
    height: "6'3\"",
    heightMetric: "191 cm",
    weight: "225 lbs",
    weightMetric: "102 kg",
    classYear: {
      en: "Sophomore (2027)",
      cs: "2. ročník (Sophomore 2027)"
    },
    jerseys: [
      { number: "29", team: "UNCW Seahawks", role: { en: "NCAA Div. I · CAA", cs: "NCAA Div. I · CAA" }, accent: "teal" },
      { number: "21", team: "Team Czechia", role: { en: "National Team", cs: "Reprezentace" }, accent: "crimson" },
      { number: "1", team: "Eagles Praha", role: { en: "Czech Extraliga", cs: "Česká Extraliga" }, accent: "navy" }
    ],
    walkUpSong: {
      title: "Obyčejný muž",
      artist: "Petr Spálený",
      context: {
        en: "2026 World Baseball Classic · Tokyo Dome",
        cs: "World Baseball Classic 2026 · Tokyo Dome"
      }
    },
    scoutingMetrics: [
      { label: { en: "Peak Exit Velocity", cs: "Max. výstupní rychlost" }, value: "100+ mph", note: { en: "Perfect Game BP", cs: "Perfect Game BP" } },
      { label: { en: "Extraliga Career FLD%", cs: "Polařská úspěšnost (Extraliga)" }, value: ".985", note: { en: "520+ chances (2024–26)", cs: "520+ zákroků (2024–26)" } },
      { label: { en: "D1 Freshman K-Rate", cs: "K% v 1. sezóně NCAA D1" }, value: "12.3%", note: { en: "4 SO in 33 AB (UNCW)", cs: "4 SO ve 33 AB (UNCW)" } },
      { label: { en: "Prep Senior Power", cs: "P27 Academy (Senior)" }, value: "11 HR", note: { en: "Led P27 Academy", cs: "Nejlepší v týmu P27" } }
    ]
  },

  headlineStats: [
    {
      value: ".273",
      label: { en: "UNCW Freshman AVG", cs: "Průměr UNCW (2026)" },
      sub: { en: "15 G · 9 GS · 7 RBI", cs: "15 Z · 9 ZS · 7 RBI" }
    },
    {
      value: ".833",
      label: { en: "2026 WBC OPS", cs: "OPS na WBC 2026" },
      sub: { en: "Tokyo Dome · .500 OBP", cs: "Tokyo Dome · .500 OBP" }
    },
    {
      value: ".828",
      label: { en: "Extraliga Career OPS", cs: "Kariérní OPS Extraliga" },
      sub: { en: "65 G · .285 BA · Eagles", cs: "65 Z · .285 BA · Eagles" }
    },
    {
      value: ".985",
      label: { en: "Career Fielding %", cs: "Úspěšnost v poli" },
      sub: { en: "1.000 at U-23 Euros '25", cs: "1.000 na ME U23 2025" }
    }
  ],

  battingStats: [
    {
      season: "2026",
      team: "Czechia U-23",
      league: "WBSC U-23 World Cup",
      category: "international",
      location: "Nicaragua",
      g: 6, gs: 5, ab: 17, r: 3, h: 4, d2: 1, t3: 0, hr: 2, rbi: 4, bb: 0, so: 4,
      avg: ".235", obp: ".222", slg: ".647", ops: ".869",
      note: { en: "Go-ahead 2-run HR vs. Great Britain (Nov 15)", cs: "Vítězný 2-bodový HR proti Velké Británii (15. 11.)" }
    },
    {
      season: "2026",
      team: "Team Czechia",
      league: "World Baseball Classic",
      category: "international",
      location: "Tokyo Dome",
      g: 3, gs: 1, ab: 3, r: 0, h: 1, d2: 0, t3: 0, hr: 0, rbi: 0, bb: 0, so: 1,
      avg: ".333", obp: ".500", slg: ".333", ops: ".833",
      note: { en: "Pool C in Tokyo · 4 PA (1 H, 1 HBP)", cs: "Skupina C v Tokiu · 4 PA (1 H, 1 HBP)" }
    },
    {
      season: "2026",
      team: "UNCW Seahawks",
      league: "NCAA Division I (CAA)",
      category: "ncaa",
      location: "Wilmington, NC",
      g: 15, gs: 9, ab: 33, r: 3, h: 9, d2: 2, t3: 0, hr: 0, rbi: 7, bb: 3, so: 4,
      avg: ".273", obp: ".324", slg: ".333", ops: ".658",
      note: { en: "Freshman · 4 RBI vs. William & Mary (Mar 28)", cs: "Freshman · 4 RBI proti William & Mary (28. 3.)" }
    },
    {
      season: "2026",
      team: "Eagles Praha",
      league: "Czech Extraliga",
      category: "extraliga",
      location: "Prague",
      g: 19, gs: 18, ab: 69, r: 10, h: 18, d2: 2, t3: 0, hr: 3, rbi: 13, bb: null, so: null,
      avg: ".261", obp: ".307", slg: ".420", ops: ".727",
      note: { en: "Summer return · .987 FLD% (151 TC)", cs: "Letní návrat · .987 FLD% (151 zákroků)" }
    },
    {
      season: "2025",
      team: "Eagles Praha",
      league: "Czech Extraliga",
      category: "extraliga",
      location: "Prague",
      g: 22, gs: 22, ab: 83, r: 14, h: 24, d2: 6, t3: 0, hr: 2, rbi: 23, bb: null, so: null,
      avg: ".289", obp: ".364", slg: ".434", ops: ".798",
      note: { en: "2025 Czech All-Star Game MVP · .984 FLD%", cs: "MVP Utkání hvězd 2025 · .984 FLD%" }
    },
    {
      season: "2025",
      team: "Czechia U-23",
      league: "U-23 European Champ.",
      category: "international",
      location: "Czechia",
      g: 5, gs: 3, ab: 11, r: 0, h: 1, d2: 0, t3: 0, hr: 0, rbi: 0, bb: 1, so: 3,
      avg: ".091", obp: ".167", slg: ".091", ops: ".258",
      note: { en: "Silver Medal · 1.000 FLD% (29 TC, 0 E)", cs: "Stříbrná medaile · 1.000 FLD% (29 zákroků, 0 E)" }
    },
    {
      season: "2024",
      team: "Eagles Praha",
      league: "Czech Extraliga",
      category: "extraliga",
      location: "Prague",
      g: 20, gs: 20, ab: 77, r: 19, h: 24, d2: 7, t3: 0, hr: 5, rbi: 15, bb: null, so: null,
      avg: ".312", obp: ".375", slg: ".597", ops: ".972",
      note: { en: "Breakout power summer · .989 FLD%", cs: "Průlomová letní sezóna · .989 FLD%" }
    },
    {
      season: "2023",
      team: "Czechia U-23",
      league: "U-23 European Champ.",
      category: "international",
      location: "Austria",
      g: 4, gs: 2, ab: 5, r: 0, h: 1, d2: 1, t3: 0, hr: 0, rbi: 2, bb: 1, so: 1,
      avg: ".200", obp: ".333", slg: ".400", ops: ".733",
      note: { en: "U-23 national debut at age 17", cs: "Debut za reprezentaci U23 v 17 letech" }
    },
    {
      season: "2021",
      team: "Eagles Praha",
      league: "Czech Extraliga",
      category: "extraliga",
      location: "Prague",
      g: null, gs: null, ab: null, r: null, h: null, d2: null, t3: null, hr: null, rbi: null, bb: null, so: null,
      avg: ".257", obp: ".333", slg: ".314", ops: ".647",
      note: { en: "Regular Extraliga catcher at age 15 · Error-free regular season", cs: "Pravidelný catcher v Extralize už v 15 letech · bez chyby v ZČ" }
    }
  ],

  extraligaCareerSummary: {
    span: "2023–2026",
    g: 65,
    avg: ".285",
    obp: ".355",
    ops: ".828",
    fld: ".985"
  },

  fieldingStats: [
    { season: "2026", team: "Eagles Praha", league: "Czech Extraliga", tc: 151, po: 130, a: 19, e: 2, fld: ".987" },
    { season: "2025", team: "Eagles Praha", league: "Czech Extraliga", tc: 193, po: 170, a: 20, e: 3, fld: ".984" },
    { season: "2025", team: "Czechia U-23", league: "U-23 European Champ.", tc: 29, po: 27, a: 2, e: 0, fld: "1.000" },
    { season: "2024", team: "Eagles Praha", league: "Czech Extraliga", tc: 176, po: 155, a: 19, e: 2, fld: ".989" }
  ],

  chartSeries: [
    { label: "Extraliga '24", avg: 0.312, obp: 0.375, slg: 0.597, ops: 0.972, tone: "navy" },
    { label: "Extraliga '25", avg: 0.289, obp: 0.364, slg: 0.434, ops: 0.798, tone: "navy" },
    { label: "UNCW D1 '26", avg: 0.273, obp: 0.324, slg: 0.333, ops: 0.658, tone: "teal" },
    { label: "WBC '26", avg: 0.333, obp: 0.500, slg: 0.333, ops: 0.833, tone: "crimson" },
    { label: "Extraliga '26", avg: 0.261, obp: 0.307, slg: 0.420, ops: 0.727, tone: "navy" },
    { label: "U-23 WC '26", avg: 0.235, obp: 0.222, slg: 0.647, ops: 0.869, tone: "crimson" }
  ],

  moments: [
    {
      date: { en: "Nov 15, 2026", cs: "15. listopadu 2026" },
      tag: { en: "WBSC U-23 World Cup", cs: "MS U23 · Nikaragua" },
      accent: "crimson",
      title: {
        en: "Go-Ahead 2-Run Homer Sinks Great Britain",
        cs: "Vítězný dvoubodový homerun proti Velké Británii"
      },
      stat: "2-for-3 · 2B · HR · 2 RBI",
      body: {
        en: "In the placement round of the 2026 WBSC U-23 Baseball World Cup in Nicaragua, Bubeník crushed a clutch 6th-inning two-run home run to lift Czechia past Great Britain, 5–4. He finished the World Cup with 2 HRs and a .647 slugging percentage.",
        cs: "Na mistrovství světa U23 v Nikaragui odpálil v 6. směně rozhodující dvoubodový homerun, kterým otočil zápas s Velkou Británií na 5:4. Turnaj zakončil se dvěma homeruny a sluggingem .647."
      }
    },
    {
      date: { en: "March 2026", cs: "Březen 2026" },
      tag: { en: "World Baseball Classic", cs: "World Baseball Classic" },
      accent: "crimson",
      title: {
        en: "Representing Czechia at Tokyo Dome",
        cs: "V českém dresu č. 21 v Tokyo Dome"
      },
      stat: "#21 · .333 AVG · .500 OBP · .833 OPS",
      body: {
        en: "Stepped away from his UNCW freshman spring to suit up for Team Czechia in Pool C at Tokyo Dome. Reached base in half his plate appearances and drew warm headlines for walking up to his grandfather Petr Spálený's classic 'Obyčejný muž'.",
        cs: "Během nováčkovské sezóny v USA odletěl s národním týmem do Tokia na World Baseball Classic. Dostal se na metu v polovině startů na pálce a zaujal i nástupovou písní „Obyčejný muž“ od svého dědečka Petra Spáleného."
      }
    },
    {
      date: { en: "March 28, 2026", cs: "28. března 2026" },
      tag: { en: "NCAA Division I · UNCW", cs: "NCAA Division I · UNCW" },
      accent: "teal",
      title: {
        en: "4-RBI Breakout Against William & Mary",
        cs: "4 RBI proti William & Mary v dresu Seahawks"
      },
      stat: "2 H · 4 RBI · CAA Play",
      body: {
        en: "After making his NCAA Division I debut against Maryland on Feb 14 and returning from Tokyo, Bubeník delivered his signature freshman outing with two hits and a season-high four RBIs in Coastal Athletic Association action.",
        cs: "Po únorovém univerzitním debutu proti Marylandu a návratu z Tokia zazářil v konferenčním utkání CAA proti William & Mary dvěma odpaly a čtyřmi staženými body."
      }
    },
    {
      date: { en: "June 2025", cs: "Červen 2025" },
      tag: { en: "Czech All-Star Game", cs: "Utkání hvězd ČR" },
      accent: "navy",
      title: {
        en: "Inaugural Czech All-Star Game MVP",
        cs: "MVP historicky prvního Utkání hvězd"
      },
      stat: "MVP · Czechia 6–4 Extraliga",
      body: {
        en: "Named Most Valuable Player of the first-ever Czech Baseball All-Star Game in Olomouc, helping lead the Czech National Team to a 6–4 victory over the Extraliga All-Star selection.",
        cs: "V historicky prvním českém baseballovém Utkání hvězd v Olomouci byl vyhlášen nejužitečnějším hráčem (MVP) při vítězství reprezentace nad výběrem Extraligy 6:4."
      }
    },
    {
      date: { en: "Summer 2025", cs: "Léto 2025" },
      tag: { en: "U-23 European Championship", cs: "Mistrovství Evropy U23" },
      accent: "crimson",
      title: {
        en: "European Silver & Flawless Defense",
        cs: "Stříbro na domácím ME U23 bez jediné chyby"
      },
      stat: "Silver · 1.000 FLD% (29 TC)",
      body: {
        en: "Anchored the defense behind the plate as Czechia captured silver on home soil and qualified for the 2026 WBSC U-23 World Cup, recording 27 putouts, 2 assists, and zero errors.",
        cs: "Pomohl českému výběru k zisku stříbrných medailí na domácím šampionátu a postupu na mistrovství světa. V obraně zapsal bezchybnou bilanci 1.000 (27 putoutů, 2 asistence, 0 chyb)."
      }
    },
    {
      date: { en: "2021 & 2024", cs: "2021 & 2024" },
      tag: { en: "Eagles Praha · Extraliga", cs: "Eagles Praha · Extraliga" },
      accent: "navy",
      title: {
        en: "Extraliga Catcher at 15, .972 OPS at 18",
        cs: "Catcher v Extralize v 15 letech, OPS .972 v 18"
      },
      stat: ".312 / .375 / .597 · 5 HR (2024)",
      body: {
        en: "Broke into Eagles Praha's top-flight lineup as a 15-year-old regular catcher without committing an error all regular season. Three summers later, he tore through the Extraliga with 5 home runs and a .972 OPS in 20 games.",
        cs: "Do základní sestavy Eagles Praha v nejvyšší soutěži naskočil jako patnáctiletý chytač a základní část odehrál bez chyby. O tři roky později zazářil pěti homeruny a OPS .972 ve 20 zápasech."
      }
    }
  ],

  timeline: [
    {
      year: "2021",
      team: "Eagles Praha",
      title: { en: "Czech Extraliga Debut at Age 15", cs: "Debut v české Extralize v 15 letech" },
      detail: {
        en: "Earned regular catching innings in Czechia's top domestic league, hitting .257/.333/.314 with error-free regular-season defense.",
        cs: "Pravidelně chytal nejvyšší domácí soutěž za Eagles Praha s průměrem .257 a bezchybnou obranou v základní části."
      }
    },
    {
      year: "2023–2025",
      team: "P27 Academy · Lexington, SC",
      title: { en: "Move to the U.S. & Power Development", cs: "Odchod do USA a rozvoj na P27 Academy" },
      detail: {
        en: "Honed his game at P27 Academy in South Carolina, posting 100+ mph exit velocities at Perfect Game events and leading the club with 11 home runs as a senior.",
        cs: "V Jižní Karolíně vyrostl v silového pálkaře (výstupní rychlost míčku 100+ mph dle Perfect Game) a v posledním ročníku vedl tým s 11 homeruny."
      }
    },
    {
      year: "2024–2025",
      team: "Eagles Praha & Czechia U-23",
      title: { en: "All-Star MVP & European Silver", cs: "MVP Utkání hvězd a stříbro z ME U23" },
      detail: {
        en: "Returned home each summer to post a .972 OPS (2024) and 23 RBIs (2025) for Eagles Praha, win 2025 Czech All-Star MVP, and claim U-23 Euro silver.",
        cs: "Každé léto posílil Eagles (.972 OPS v 2024, 23 RBI v 2025), vyhrál cenu MVP na Utkání hvězd 2025 a získal stříbro na ME U23."
      }
    },
    {
      year: "2026",
      team: "UNCW Seahawks & Team Czechia",
      title: { en: "NCAA D1 Debut, Tokyo WBC & U-23 World Cup", cs: "NCAA Div. I, Tokyo WBC a MS U23" },
      detail: {
        en: "Hit .273 as a true freshman at UNC Wilmington, competed for Czechia at the 2026 World Baseball Classic in Tokyo, and hit a game-winning HR vs. Great Britain at the U-23 World Cup.",
        cs: "Zapsal .273 v nováčkovské sezóně za UNC Wilmington, reprezentoval Česko na World Baseball Classic v Tokiu a rozhodl zápas s Británií na MS U23."
      }
    },
    {
      year: "2027",
      team: "UNCW Seahawks & Team Czechia",
      title: { en: "Sophomore D1 Slate & EuroBaseball 2027", cs: "2. sezóna v UNCW a Mistrovství Evropy 2027" },
      detail: {
        en: "Opening Day at Brooks Field on Feb 19 vs. Radford, followed by the CAA campaign and a huge late-summer international run culminating in Germany's European Championship.",
        cs: "Start sezóny na Brooks Field 19. února proti Radfordu, kompletní ročník CAA a nabitý konec léta s Prague Baseball Week a ME v Německu."
      }
    }
  ],

  /**
   * 2027 Schedule
   * -------------
   * UNCW games store exact ISO timestamps with Eastern offset (-05:00 before Mar 14, -04:00 from Mar 14)
   * so the site can render exact Wilmington (ET) AND Prague (CET/CEST) dates/times automatically,
   * including midnight date rollovers, and generate valid .ics files.
   * For TBA times or multi-day tournaments, `tba: true` or `allDay: true` is used.
   */
  schedule2027: [
    // February 2027 — UNCW
    { id: "uncw-01", start: "2027-02-19T16:00:00-05:00", opponent: "Radford", venue: "Brooks Field · Wilmington, NC", homeAway: "home", competition: "uncw", tag: "Opening Day", series: "Radford Series" },
    { id: "uncw-02", start: "2027-02-20T16:00:00-05:00", opponent: "Radford", venue: "Brooks Field · Wilmington, NC", homeAway: "home", competition: "uncw", tag: "Non-Conf", series: "Radford Series" },
    { id: "uncw-03", start: "2027-02-21T13:00:00-05:00", opponent: "Radford", venue: "Brooks Field · Wilmington, NC", homeAway: "home", competition: "uncw", tag: "Non-Conf", series: "Radford Series" },
    { id: "uncw-04", date: "2027-02-26", tba: true, opponent: "Indiana", venue: "Fifth Third Park · Spartanburg, SC", homeAway: "neutral", competition: "uncw", tag: "Spartanburg Series" },
    { id: "uncw-05", date: "2027-02-27", tba: true, opponent: "Austin Peay", venue: "Fifth Third Park · Spartanburg, SC", homeAway: "neutral", competition: "uncw", tag: "Spartanburg Series" },
    { id: "uncw-06", date: "2027-02-28", tba: true, opponent: "Wofford", venue: "Fifth Third Park · Spartanburg, SC", homeAway: "neutral", competition: "uncw", tag: "Spartanburg Series" },

    // March 2027 — UNCW (EST -05:00 through Mar 13; EDT -04:00 starting Mar 14)
    { id: "uncw-07", start: "2027-03-03T18:00:00-05:00", opponent: "The Citadel", venue: "Charleston, SC", homeAway: "away", competition: "uncw", tag: "Midweek" },
    { id: "uncw-08", start: "2027-03-05T18:00:00-05:00", opponent: "Mercer", venue: "Brooks Field · Wilmington, NC", homeAway: "home", competition: "uncw", tag: "Non-Conf" },
    { id: "uncw-09", start: "2027-03-06T16:00:00-05:00", opponent: "Mercer", venue: "Brooks Field · Wilmington, NC", homeAway: "home", competition: "uncw", tag: "Non-Conf" },
    { id: "uncw-10", start: "2027-03-07T13:00:00-05:00", opponent: "Mercer", venue: "Brooks Field · Wilmington, NC", homeAway: "home", competition: "uncw", tag: "Non-Conf" },
    { id: "uncw-11", start: "2027-03-09T18:00:00-05:00", opponent: "Charleston Southern", venue: "Brooks Field · Wilmington, NC", homeAway: "home", competition: "uncw", tag: "Midweek" },
    { id: "uncw-12", start: "2027-03-12T18:00:00-05:00", opponent: "Campbell", venue: "Brooks Field · Wilmington, NC", homeAway: "home", competition: "caa", tag: "CAA" },
    { id: "uncw-13", start: "2027-03-13T16:00:00-05:00", opponent: "Campbell", venue: "Brooks Field · Wilmington, NC", homeAway: "home", competition: "caa", tag: "CAA" },
    { id: "uncw-14", start: "2027-03-14T13:00:00-04:00", opponent: "Campbell", venue: "Brooks Field · Wilmington, NC", homeAway: "home", competition: "caa", tag: "CAA" },
    { id: "uncw-15", start: "2027-03-16T18:00:00-04:00", opponent: "The Citadel", venue: "Brooks Field · Wilmington, NC", homeAway: "home", competition: "uncw", tag: "Midweek" },
    { id: "uncw-16", start: "2027-03-19T18:00:00-04:00", opponent: "William & Mary", venue: "Williamsburg, VA", homeAway: "away", competition: "caa", tag: "CAA" },
    { id: "uncw-17", start: "2027-03-20T15:00:00-04:00", opponent: "William & Mary", venue: "Williamsburg, VA", homeAway: "away", competition: "caa", tag: "CAA" },
    { id: "uncw-18", start: "2027-03-21T13:00:00-04:00", opponent: "William & Mary", venue: "Williamsburg, VA", homeAway: "away", competition: "caa", tag: "CAA" },
    { id: "uncw-19", start: "2027-03-25T18:00:00-04:00", opponent: "Elon", venue: "Elon, NC", homeAway: "away", competition: "caa", tag: "CAA" },
    { id: "uncw-20", start: "2027-03-26T18:00:00-04:00", opponent: "Elon", venue: "Elon, NC", homeAway: "away", competition: "caa", tag: "CAA" },
    { id: "uncw-21", start: "2027-03-27T13:00:00-04:00", opponent: "Elon", venue: "Elon, NC", homeAway: "away", competition: "caa", tag: "CAA" },
    { id: "uncw-22", start: "2027-03-30T18:00:00-04:00", opponent: "Coastal Carolina", venue: "Brooks Field · Wilmington, NC", homeAway: "home", competition: "uncw", tag: "Marquee" },

    // April 2027 — UNCW + Extraliga Opening
    { id: "uncw-23", start: "2027-04-02T18:00:00-04:00", opponent: "North Carolina A&T", venue: "Brooks Field · Wilmington, NC", homeAway: "home", competition: "caa", tag: "CAA" },
    { id: "cz-ext-01", date: "2027-04-02", endDate: "2027-04-04", allDay: true, opponent: "Czech Extraliga Opening Weekend", venue: "Czech Republic (Eagles Praha)", homeAway: "neutral", competition: "czech", tag: "Extraliga" },
    { id: "uncw-24", start: "2027-04-03T16:00:00-04:00", opponent: "North Carolina A&T", venue: "Brooks Field · Wilmington, NC", homeAway: "home", competition: "caa", tag: "CAA" },
    { id: "uncw-25", start: "2027-04-04T14:00:00-04:00", opponent: "North Carolina A&T", venue: "Brooks Field · Wilmington, NC", homeAway: "home", competition: "caa", tag: "CAA" },
    { id: "uncw-26", start: "2027-04-07T18:00:00-04:00", opponent: "North Carolina (UNC)", venue: "Boshamer Stadium · Chapel Hill, NC", homeAway: "away", competition: "uncw", tag: "Marquee" },
    { id: "uncw-27", start: "2027-04-09T15:00:00-04:00", opponent: "Monmouth", venue: "West Long Branch, NJ", homeAway: "away", competition: "caa", tag: "CAA" },
    { id: "uncw-28", start: "2027-04-10T13:00:00-04:00", opponent: "Monmouth", venue: "West Long Branch, NJ", homeAway: "away", competition: "caa", tag: "CAA" },
    { id: "uncw-29", start: "2027-04-11T13:00:00-04:00", opponent: "Monmouth", venue: "West Long Branch, NJ", homeAway: "away", competition: "caa", tag: "CAA" },
    { id: "uncw-30", start: "2027-04-13T18:00:00-04:00", opponent: "East Carolina", venue: "Brooks Field · Wilmington, NC", homeAway: "home", competition: "uncw", tag: "Marquee" },
    { id: "uncw-31", start: "2027-04-16T18:00:00-04:00", opponent: "College of Charleston", venue: "Brooks Field · Wilmington, NC", homeAway: "home", competition: "caa", tag: "CAA" },
    { id: "uncw-32", start: "2027-04-17T16:00:00-04:00", opponent: "College of Charleston", venue: "Brooks Field · Wilmington, NC", homeAway: "home", competition: "caa", tag: "CAA" },
    { id: "uncw-33", start: "2027-04-18T14:00:00-04:00", opponent: "College of Charleston", venue: "Brooks Field · Wilmington, NC", homeAway: "home", competition: "caa", tag: "CAA" },
    { id: "uncw-34", start: "2027-04-20T18:00:00-04:00", opponent: "East Carolina", venue: "Greenville, NC", homeAway: "away", competition: "uncw", tag: "Marquee" },
    { id: "uncw-35", start: "2027-04-23T18:00:00-04:00", opponent: "North Carolina A&T", venue: "Greensboro, NC", homeAway: "away", competition: "caa", tag: "CAA" },
    { id: "uncw-36", start: "2027-04-24T14:00:00-04:00", opponent: "North Carolina A&T", venue: "Greensboro, NC", homeAway: "away", competition: "caa", tag: "CAA" },
    { id: "uncw-37", start: "2027-04-25T13:00:00-04:00", opponent: "North Carolina A&T", venue: "Greensboro, NC", homeAway: "away", competition: "caa", tag: "CAA" },
    { id: "uncw-38", start: "2027-04-27T18:00:00-04:00", opponent: "High Point", venue: "High Point, NC", homeAway: "away", competition: "uncw", tag: "Midweek" },
    { id: "uncw-39", start: "2027-04-30T18:00:00-04:00", opponent: "USC Upstate", venue: "Spartanburg, SC", homeAway: "away", competition: "uncw", tag: "Non-Conf" },

    // May 2027 — UNCW
    { id: "uncw-40", start: "2027-05-01T16:00:00-04:00", opponent: "USC Upstate", venue: "Spartanburg, SC", homeAway: "away", competition: "uncw", tag: "Non-Conf" },
    { id: "uncw-41", start: "2027-05-02T13:00:00-04:00", opponent: "USC Upstate", venue: "Spartanburg, SC", homeAway: "away", competition: "uncw", tag: "Non-Conf" },
    { id: "uncw-42", start: "2027-05-04T18:00:00-04:00", opponent: "NC State", venue: "Doak Field · Raleigh, NC", homeAway: "away", competition: "uncw", tag: "Marquee" },
    { id: "uncw-43", start: "2027-05-07T18:00:00-04:00", opponent: "Northeastern", venue: "Brooks Field · Wilmington, NC", homeAway: "home", competition: "caa", tag: "CAA" },
    { id: "uncw-44", start: "2027-05-08T16:00:00-04:00", opponent: "Northeastern", venue: "Brooks Field · Wilmington, NC", homeAway: "home", competition: "caa", tag: "CAA" },
    { id: "uncw-45", start: "2027-05-09T13:00:00-04:00", opponent: "Northeastern", venue: "Brooks Field · Wilmington, NC", homeAway: "home", competition: "caa", tag: "CAA" },
    { id: "uncw-46", start: "2027-05-11T18:00:00-04:00", opponent: "NC State", venue: "Brooks Field · Wilmington, NC", homeAway: "home", competition: "uncw", tag: "Marquee" },
    { id: "uncw-47", start: "2027-05-14T18:00:00-04:00", opponent: "William & Mary", venue: "Brooks Field · Wilmington, NC", homeAway: "home", competition: "caa", tag: "CAA" },
    { id: "uncw-48", start: "2027-05-15T16:00:00-04:00", opponent: "William & Mary", venue: "Brooks Field · Wilmington, NC", homeAway: "home", competition: "caa", tag: "CAA" },
    { id: "uncw-49", start: "2027-05-16T13:00:00-04:00", opponent: "William & Mary", venue: "Brooks Field · Wilmington, NC", homeAway: "home", competition: "caa", tag: "CAA" },
    { id: "uncw-50", start: "2027-05-18T18:00:00-04:00", opponent: "Duke", venue: "Durham, NC", homeAway: "away", competition: "uncw", tag: "Marquee" },
    { id: "uncw-51", start: "2027-05-20T18:00:00-04:00", opponent: "College of Charleston", venue: "Mt. Pleasant, SC", homeAway: "away", competition: "caa", tag: "CAA" },
    { id: "uncw-52", start: "2027-05-21T16:00:00-04:00", opponent: "College of Charleston", venue: "Mt. Pleasant, SC", homeAway: "away", competition: "caa", tag: "CAA" },
    { id: "uncw-53", start: "2027-05-22T13:00:00-04:00", opponent: "College of Charleston", venue: "Mt. Pleasant, SC", homeAway: "away", competition: "caa", tag: "CAA" },

    // Late Summer / Fall 2027 — Czech National Team Calendar
    { id: "cz-u23-27", date: "2027-08-02", endDate: "2027-08-07", allDay: true, opponent: "U-23 Baseball European Championship", venue: "Brno, Czech Republic", homeAway: "home", competition: "czech", tag: "WBSC Europe" },
    { id: "cz-pbw-27", date: "2027-08-29", endDate: "2027-09-01", allDay: true, opponent: "Prague Baseball Week 2027", venue: "Prague, Czech Republic", homeAway: "home", competition: "czech", tag: "Intl Showcase" },
    { id: "cz-euro-27", date: "2027-09-04", endDate: "2027-09-12", allDay: true, opponent: "Men's European Baseball Championship", venue: "Regensburg & Munich, Germany", homeAway: "neutral", competition: "czech", tag: "EuroBaseball '27" }
  ],

  articles: [
    {
      source: "WBSC",
      lang: "EN",
      date: { en: "Nov 15, 2026", cs: "15. 11. 2026" },
      title: "Matouš Bubeník's two-run homer secures Czechia win over Great Britain",
      summary: {
        en: "Official WBSC U-23 Baseball World Cup game report covering Bubeník's clutch 6th-inning two-run homer in Nicaragua to lift Czechia 5–4.",
        cs: "Oficiální report WBSC z MS U23 v Nikaragui o Matoušově vítězném dvoubodovém homerunu v 6. směně proti Velké Británii (5:4)."
      },
      url: "https://www.wbsc.org/en/news/wbsc-u-23-baseball-world-cup-2026-presented-by-raxus-game-report-46-czechia-great-britain",
      accent: "crimson"
    },
    {
      source: "UNCW Athletics",
      lang: "EN",
      date: { en: "Nov 9, 2026", cs: "9. 11. 2026" },
      title: "Bubenik Represents Czech Republic At U23 Baseball World Cup",
      summary: {
        en: "UNC Wilmington feature on sophomore catcher Matouš Bubeník earning his spot on Team Czechia's World Cup roster.",
        cs: "Článek na oficiálním webu UNC Wilmington o Matoušově nominaci za českou reprezentaci na Mistrovství světa U23."
      },
      url: "https://uncwsports.com/news/2026/11/9/bubenik-represents-czech-republic-at-u23-baseball-world-cup.aspx",
      accent: "teal"
    },
    {
      source: "iSport.cz / Blesk",
      lang: "CZ",
      date: { en: "Mar 2026", cs: "Březen 2026" },
      title: "Bubeník, baseballista s rodokmenem: máma Wolfová fandí v Tokiu. Co děda Petr Spálený?",
      summary: {
        en: "Czech sports feature from Tokyo Dome profiling Bubeník's World Baseball Classic run and his walk-up song tribute to his grandfather.",
        cs: "Reportáž z Tokia o startu Matouše Bubeníka na World Baseball Classic, fandění rodiny a nástupové písni dědečka Petra Spáleného."
      },
      url: "https://isport.blesk.cz/clanek/ostatni-dalsi-sporty-baseball/473041/bubenik-baseballista-s-rodokmenem-mama-wolfova-fandi-v-tokiu-co-deda-petr-spaleny.html",
      accent: "crimson"
    },
    {
      source: "Sport.cz",
      lang: "CZ",
      date: { en: "Jun 2025", cs: "Červen 2025" },
      title: "Baseballová reprezentace porazila v Utkání hvězd výběr extraligy",
      summary: {
        en: "Recap of the inaugural Czech Baseball All-Star Game in Olomouc, where Team Czechia won 6–4 and Bubeník was named MVP.",
        cs: "Ohlédnutí za historicky prvním českým Utkáním hvězd v Olomouci, kde reprezentace zvítězila 6:4 a Matouš získal cenu MVP."
      },
      url: "https://www.sport.cz/clanek/ostatni-baseballova-reprezentace-porazila-v-utkani-hvezd-vyber-extraligy-5246359",
      accent: "navy"
    },
    {
      source: "Eagles Praha",
      lang: "CZ",
      date: { en: "Extraliga Feature", cs: "Extraliga · Rozhovor" },
      title: "Matouš Bubeník si věří na sérii s Hrochy",
      summary: {
        en: "Club interview with Eagles Praha catcher Matouš Bubeník previewing Extraliga series action against Hroši Brno.",
        cs: "Klubový rozhovor s Matoušem Bubeníkem před extraligovou sérií Eagles Praha proti Hrochům Brno."
      },
      url: "https://www.eagles.cz/c/matous-bubenik-si-veri-na-serii-s-hrochy-853",
      accent: "navy"
    },
    {
      source: "Baseball America",
      lang: "EN",
      date: { en: "Scouting Profile", cs: "Skautský profil" },
      title: "Matous Bubenik — Player Profile & Scouting Report",
      summary: {
        en: "Baseball America's player database entry tracking Bubeník's collegiate and international trajectory.",
        cs: "Profil Matouše Bubeníka v databázi prestižního amerického magazínu Baseball America."
      },
      url: "https://www.baseballamerica.com/players/1709878-matous-bubenik/",
      accent: "teal"
    }
  ],

  officialLinks: [
    {
      name: "UNCW Athletics — 2027 Schedule",
      category: { en: "Live Stats & Box Scores", cs: "Živé přenosy a výsledky" },
      desc: { en: "Official Seahawks schedule, live game stats, and broadcast links (FloCollege).", cs: "Oficiální rozpis UNCW Seahawks, live statistiky a odkazy na přenosy (FloCollege)." },
      url: "https://uncwsports.com/sports/baseball/schedule/2027",
      badge: "UNCW"
    },
    {
      name: "UNCW Player Bio (#29)",
      category: { en: "Official Bio", cs: "Oficiální profil" },
      desc: { en: "Official NCAA Division I roster bio, game-by-game logs, and season notes.", cs: "Oficiální univerzitní profil, přehled zápasů a statistiky sezóny." },
      url: "https://uncwsports.com/sports/baseball/roster/matous-bubenik/9622",
      badge: "NCAA D1"
    },
    {
      name: "D1Baseball — Player Profile",
      category: { en: "College Analytics", cs: "Univerzitní statistiky" },
      desc: { en: "Detailed Division I batting splits, strikeout rates, and game stats for Matouš.", cs: "Podrobné D1 statistiky, K% a pálkařské přehledy Matouše Bubeníka." },
      url: "https://d1baseball.com/player/1791262/",
      badge: "D1"
    },
    {
      name: "Baseball-Reference Bullpen",
      category: { en: "Career Archive", cs: "Kariérní archiv" },
      desc: { en: "Historical international and Extraliga record for Matouš Bubeník.", cs: "Historické záznamy z Extraligy i mezinárodních turnajů." },
      url: "https://www.baseball-reference.com/bullpen/Matou%C5%A1_Buben%C3%ADk",
      badge: "B-REF"
    },
    {
      name: "Baseball.cz (ČBA Stats)",
      category: { en: "Czech Baseball", cs: "Český baseball" },
      desc: { en: "Official Czech Baseball Association Extraliga player statistics for Matouš.", cs: "Oficiální profil a statistiky Matouše Bubeníka v Extralize (ČBA)." },
      url: "https://stats.baseball.cz/cs/events/extraliga-2026/teams/43159/players/739240",
      badge: "ČBA"
    },
    {
      name: "WBSC Europe",
      category: { en: "International", cs: "Mezinárodní" },
      desc: { en: "WBSC Europe tournament hubs & live play-by-play for 2027 EuroBaseball & U-23.", cs: "Oficiální portál ME 2027, ME U23 a evropských reprezentačních turnajů." },
      url: "https://www.wbsceurope.org/en",
      badge: "WBSC"
    }
  ],

  i18n: {
    en: {
      navOverview: "Overview",
      navStats: "Stats",
      navSchedule: "2027 Schedule",
      navHighlights: "Moments",
      navArticles: "Press",
      navTimeline: "Career",
      navLinks: "Follow Live",
      heroEyebrow: "PRAGUE ↔ WILMINGTON",
      heroBio: "Czech national team catcher and UNC Wilmington Seahawks sophomore. From cracking the Czech Extraliga at 15 with Eagles Praha to stepping into the batter's box at Tokyo Dome for the 2026 World Baseball Classic.",
      countdownLabel: "NEXT SCHEDULED FIRST PITCH",
      countdownSub: "UNCW Opening Day · vs. Radford · Brooks Field",
      days: "DAYS",
      hrs: "HRS",
      min: "MIN",
      sec: "SEC",
      btnFullSchedule: "2027 Game Calendar",
      vitalsTitle: "Player Vitals",
      vitalPos: "Position",
      vitalBT: "Bats / Throws",
      vitalSize: "Height / Weight",
      vitalBorn: "Born",
      vitalHome: "Hometown",
      vitalClass: "College Year",
      walkupLabel: "TOKYO DOME WALK-UP",
      statsEyebrow: "CAREER & SEASON STATS",
      statsTitle: "Statistics",
      statsSub: "Verified batting and fielding lines across NCAA Division I, WBSC international play, and the Czech Extraliga.",
      filterAll: "All Levels",
      filterNcaa: "UNCW (NCAA D1)",
      filterIntl: "Team Czechia",
      filterExtra: "Czech Extraliga",
      battingHeading: "Batting Stats",
      fieldingHeading: "Fielding Stats",
      chartHeading: "Slash Line & OPS Comparison",
      scoutingHeading: "Scouting & Tool Snapshot",
      swipeTable: "← Swipe →",
      swipeCal: "← Swipe week →",
      extraligaFooter: "Official ČBA Extraliga Career Totals (2023–2026):",
      schedEyebrow: "GAME DAY TRACKER",
      schedTitle: "2027 Schedule & Calendar",
      schedSub: "All 53 UNCW Seahawks regular-season games plus key 2027 Czech baseball & European Championship dates. Toggle between Prague and Wilmington time zones.",
      tzPrague: "Prague (CET/CEST)",
      tzWilmington: "Wilmington (ET)",
      viewList: "Schedule List",
      viewCalendar: "Month Grid",
      schedFilterAll: "All Events",
      schedFilterUncw: "UNCW All",
      schedFilterCaa: "CAA Conf",
      schedFilterHome: "Brooks Field",
      schedFilterCzech: "Czechia / Intl",
      monthAll: "All Months",
      thDate: "Date",
      thTime: "First Pitch",
      thMatchup: "Matchup / Event",
      thVenue: "Ballpark / City",
      thComp: "Stage",
      thCal: "Cal",
      nextDayBadge: "+1d Prague",
      tbaLabel: "Time TBA",
      allDayLabel: "Tournament",
      homeLabel: "vs.",
      awayLabel: "at",
      neutralLabel: "vs.",
      exportFiltered: "Export Shown (.ics)",
      momentsEyebrow: "BOX SCORE MILESTONES",
      momentsTitle: "Signature Moments",
      momentsSub: "Defining performances from Tokyo Dome and Nicaragua to Wilmington and Prague.",
      articlesEyebrow: "IN THE MEDIA",
      articlesTitle: "Articles & Coverage",
      articlesSub: "Game reports, interviews, and profiles featuring Matouš across Czech, European, and U.S. baseball press.",
      readArticle: "Read article",
      timelineEyebrow: "PATH TO THE PLATE",
      timelineTitle: "Career Progression",
      linksEyebrow: "GAME DAY DIRECTORY",
      linksTitle: "Live Stats, Box Scores & Official Profiles",
      linksSub: "Bookmark these links to follow pitch-by-pitch updates, box scores, and broadcasts throughout 2027."
    },
    cs: {
      navOverview: "Přehled",
      navStats: "Statistiky",
      navSchedule: "Rozpis 2027",
      navHighlights: "Milníky",
      navArticles: "Články",
      navTimeline: "Kariéra",
      navLinks: "Živé přenosy",
      heroEyebrow: "PRAHA ↔ WILMINGTON",
      heroBio: "Český reprezentační catcher a hráč univerzitního týmu UNC Wilmington Seahawks. Od extraligového debutu za Eagles Praha v patnácti letech až po pálku v Tokyo Dome na World Baseball Classic 2026.",
      countdownLabel: "ODPOČET DO STARTU SEZÓNY",
      countdownSub: "Start sezóny UNCW · vs. Radford · Brooks Field",
      days: "DNÍ",
      hrs: "HOD",
      min: "MIN",
      sec: "SEK",
      btnFullSchedule: "Kalendář zápasů 2027",
      vitalsTitle: "Karta hráče",
      vitalPos: "Pozice",
      vitalBT: "Pálka / Hod",
      vitalSize: "Výška / Váha",
      vitalBorn: "Narozen",
      vitalHome: "Domov",
      vitalClass: "Ročník USA",
      walkupLabel: "NÁSTUPOVÁ PÍSEŇ · TOKIO",
      statsEyebrow: "KOMPLETNÍ BILANCE",
      statsTitle: "Statistiky",
      statsSub: "Ověřené pálkařské a polařské statistiky z NCAA Division I, české reprezentace a Extraligy.",
      filterAll: "Všechny soutěže",
      filterNcaa: "UNCW (NCAA D1)",
      filterIntl: "Reprezentace ČR",
      filterExtra: "Česká Extraliga",
      battingHeading: "Pálkařské statistiky",
      fieldingHeading: "Polařské statistiky (Catcher / Pole)",
      chartHeading: "Srovnání AVG / OBP / SLG / OPS",
      scoutingHeading: "Hráčský profil a parametry",
      swipeTable: "← Posuňte →",
      swipeCal: "← Posuňte týden →",
      extraligaFooter: "Oficiální souhrn ČBA v Extralize (2023–2026):",
      schedEyebrow: "ZÁPASOVÝ KALENDÁŘ",
      schedTitle: "Rozpis a kalendář 2027",
      schedSub: "Všech 53 zápasů základní části UNCW Seahawks plus hlavní termíny české reprezentace a ME 2027. Automatický přepočet času mezi Wilmingtonem a Prahou.",
      tzPrague: "Praha (SEČ/SELČ)",
      tzWilmington: "Wilmington (ET)",
      viewList: "Seznam zápasů",
      viewCalendar: "Měsíční kalendář",
      schedFilterAll: "Všechny akce",
      schedFilterUncw: "Vše UNCW",
      schedFilterCaa: "Konference CAA",
      schedFilterHome: "Doma (Brooks Field)",
      schedFilterCzech: "ČR / Evropa",
      monthAll: "Všechny měsíce",
      thDate: "Datum",
      thTime: "Začátek",
      thMatchup: "Soupeř / Turnaj",
      thVenue: "Stadion / Město",
      thComp: "Soutěž",
      thCal: "Kal.",
      nextDayBadge: "+1 den v ČR",
      tbaLabel: "Čas upřesněn",
      allDayLabel: "Turnaj",
      homeLabel: "vs.",
      awayLabel: "u",
      neutralLabel: "vs.",
      exportFiltered: "Exportovat filtr (.ics)",
      momentsEyebrow: "KLÍČOVÉ ZÁPASY",
      momentsTitle: "Největší momenty",
      momentsSub: "Zlomové okamžiky z Tokyo Dome, Nikaraguy, Wilmingtonu i domácí Extraligy.",
      articlesEyebrow: "V MÉDIÍCH",
      articlesTitle: "Články a rozhovory",
      articlesSub: "Reportáže, rozhovory a profily, kde se o Matoušovi psalo v českých, evropských i amerických médiích.",
      readArticle: "Číst článek",
      timelineEyebrow: "CESTA NA PÁLKU",
      timelineTitle: "Kariérní osa",
      linksEyebrow: "KDE SLEDOVAT ŽIVĚ",
      linksTitle: "Live statistiky a oficiální profily",
      linksSub: "Rychlé odkazy pro rodinu a fanoušky na živé zápisy, tabulky a přenosy v sezóně 2027."
    }
  }
};
