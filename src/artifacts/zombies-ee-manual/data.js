// Map list. Walkthrough text and screenshots load live from the CoD Wiki (WikiGuide.jsx).
export const DATA = [
  {
    id: "waw", name: "World at War", ix: "01", year: "2008", sub: "The origin. Treyarch's first zombies — only Der Riese has a true quest.",
    maps: [
      { n: "Nacht der Untoten", img: "https://static.wikia.nocookie.net/callofduty/images/2/2b/Nacht_Der_Untoten_Menu_Selection_WaW.png/revision/latest?cb=20161009103531", q: "No main quest — survival only", noee: true, diff: 0, players: "1–4",
        blurb: "The map that started it all. No quest, no Pack-a-Punch, no perks. Pure survival in a bombed-out bunker.",
        easter: "Hidden song: shoot the radio to the right of the Mystery Box in the Help Room to trigger the track \"WTF\". (In later remasters, shoot the 9 red barrels outside for \"Undone\".)" },
      { n: "Verrückt", img: "https://static.wikia.nocookie.net/callofduty/images/a/a1/Verruckt_Menu_Selection_WaW.png/revision/latest?cb=20161009103542", q: "No main quest — survival only", noee: true, diff: 0, players: "1–4",
        blurb: "The asylum. Introduced Perk-a-Colas and the power switch. No completable quest.",
        easter: "Hidden song \"Lullaby for a Dead Man\": flush one of the toilets three times." },
      { n: "Shi No Numa", img: "https://static.wikia.nocookie.net/callofduty/images/2/2f/Shi_No_Numa_Menu_Selection_WaW.png/revision/latest?cb=20161009103553", q: "No main quest — survival only", noee: true, diff: 0, players: "1–4",
        blurb: "The Swamp of Death. Introduced the Wunderwaffe DG-2, the Zombie Monkeys round break, and the four-character crew. No main quest in the original.",
        easter: "Hidden song: shoot the four hanging pans inside the Fishing Hut." },
      { n: "Der Riese", img: "https://static.wikia.nocookie.net/callofduty/images/8/86/Der_Riese_Menu_Selection_WaW.png/revision/latest?cb=20161009103603", q: "Fly Trap", url: "Fly_Trap", diff: 1, players: "1–4", reward: "Permanently unlocks Pack-a-Punch",
        blurb: "The Giant. The first-ever Zombies Easter egg. There's no cutscene reward — completing it simply unlocks the Pack-a-Punch teleporter sequence and plays a buzzing fly / teddy bear sound." }
    ]
  },

  {
    id: "bo1", name: "Black Ops", ix: "02", year: "2010", sub: "Easter eggs become real questlines with reward cutscenes, starting with Ascension.",
    maps: [
      { n: "Kino der Toten", img: "https://static.wikia.nocookie.net/callofduty/images/9/97/Kino_Der_Toten_Menu_Selection_BO.png/revision/latest?cb=20240710065123", q: "No main quest", noee: true, diff: 0, players: "1–4",
        blurb: "The theater. The first map to feature teleporters tied to Pack-a-Punch as a core mechanic, plus the three teddy bears. No completable main quest.",
        easter: "Hidden song \"115\" by Elena Siegman: activate the three meteor rocks (one near spawn, one in the dressing room, one in the alley)." },
      { n: '"Five"', img: "https://static.wikia.nocookie.net/callofduty/images/3/34/Five_Menu_Selection_BO.png/revision/latest?cb=20240710065748", q: "No main quest", noee: true, diff: 0, players: "1–4",
        blurb: "The Pentagon, with JFK, Nixon, McNamara and Castro. Has a DEFCON/teleporter side activity and the Pentagon Thief, but no rewarded main quest.",
        easter: "Hidden song \"Won't Back Down\" by Eminem: activate three red phones around the map." },
      { n: "Ascension", img: "https://static.wikia.nocookie.net/callofduty/images/f/fd/Ascension_Menu_Selection_BO.png/revision/latest?cb=20240710071357", q: "Casimir Mechanism", url: "Casimir_Mechanism", diff: 2, players: "Co-op (4 recommended)", reward: "Free perk drop + lore audio reels", rand: true,
        blurb: "The Soviet cosmodrome. The first true rewarded main quest — free the trapped scientist Gersh by powering the Casimir Mechanism." },
      { n: "Call of the Dead", img: "https://static.wikia.nocookie.net/callofduty/images/7/78/Call_of_the_Dead_Menu_Selection_BO.png/revision/latest?cb=20240710073620", solo: ["Stand-in"], builds: ["V-R11"], solvers: ["dials"], q: "Ensemble Cast (co-op) / Stand-in (solo)", url: "Ensemble_Cast", diff: 2, players: "1 (Stand-in) or 4 (Ensemble Cast)", reward: "Vril Rod weapon + frees George Romero", rand: true,
        blurb: "A horror-movie set with the celebrity cast (Romero, Buff, Rooker, Hardin, Cross) and the original WaW crew via radios. Free director George A. Romero, who roams the map as a mini-boss." },
      { n: "Shangri-La", img: "https://static.wikia.nocookie.net/callofduty/images/d/d5/Shangri-La_Menu_Selection_BO.png/revision/latest?cb=20240710075204", builds: ["31-79 JGb215"], solvers: ["tiles"], q: "Time Travel Will Tell", url: "Time_Travel_Will_Tell", diff: 3, players: "Co-op (2+)", reward: "Focusing Stone + permanent Pack-a-Punch perk", rand: true,
        blurb: "A tropical temple with the Primis-era crew. A puzzle-heavy quest involving the map's geyser/mine-cart traversal, the focusing stone, and time manipulation." },
      { n: "Moon", img: "https://static.wikia.nocookie.net/callofduty/images/c/cc/Moon_Menu_Selection_BO.png/revision/latest?cb=20240710075602", builds: ["Wave Gun"], solvers: ["simon"], q: "Richtofen's Grand Scheme", url: "Richtofen%27s_Grand_Scheme", diff: 3, players: "Co-op (recommended)", reward: "Richtofen takes control of the zombies (story-defining)", rand: true,
        blurb: "Area 51 → the Moon base. The climax of the BO1 story: complete the \"Cryogenic Slumber Party\" setup, then Richtofen's Grand Scheme to swap souls and seize the Aether. Optionally help Maxis instead (\"Big Bang Theory\")." }
    ]
  },

  {
    id: "bo2", name: "Black Ops II", ix: "03", year: "2012", sub: "The branching Maxis vs. Richtofen saga, plus Mob of the Dead and Origins.",
    maps: [
      { n: "TranZit", img: "https://static.wikia.nocookie.net/callofduty/images/f/f9/TranZit_lobby_BOII.png/revision/latest?cb=20161102222339", builds: ["Thrustodyne Aeronautics Model 23"], q: "Tower of Babble", url: "Tower_of_Babble", diff: 3, players: "Co-op (4 recommended)", reward: "Aligns the storyline with Maxis or Richtofen", rand: true,
        blurb: "The bus route through the fog. Build the obelisk Tower and power it for either Maxis or Richtofen by feeding zombie souls into it." },
      { n: "Die Rise", img: "https://static.wikia.nocookie.net/callofduty/images/6/60/Die_Rise_menu_selection_BO2.png/revision/latest?cb=20161102222915", builds: ["Sliquifier"], solvers: ["mahjong"], q: "High Maintenance", url: "High_Maintenance", diff: 3, players: "Co-op (4 recommended)", reward: "Continues the Maxis/Richtofen branch", rand: true,
        blurb: "The collapsing skyscrapers of China. Build the Trample Steam, feed the Tower (again Maxis vs. Richtofen), and use elevators and the Sliquifier." },
      { n: "Mob of the Dead", img: "https://static.wikia.nocookie.net/callofduty/images/a/aa/Mob_of_the_Dead_menu_selection_BO2.png/revision/latest?cb=20161102222825", builds: ["Blundergat", "Hell's Retriever"], q: "Pop Goes the Weasel  ·  No One Escapes Alive (fly the Icarus)", url: "Pop_Goes_the_Weasel", diff: 4, players: "1–4", reward: "Free perks + the Golden Spork; flying the Icarus completes the loop", rand: true,
        blurb: "Alcatraz with the gangster crew. Build the Icarus plane to escape, complete the bridge/electric-chair steps, then optionally feed the acid (Hell's Retriever → Redeemer) to reveal the true cycle." },
      { n: "Buried", img: "https://static.wikia.nocookie.net/callofduty/images/7/71/Buried_menu_BOII.png/revision/latest?cb=20161102222409", builds: ["Paralyzer"], q: "Mined Games  ·  Richtofen's & Maxis' Endgame", url: "Mined_Games", diff: 3, players: "Co-op (2+)", reward: "Faction win; Endgame (Pylon) sets up the final allegiance", rand: true,
        blurb: "The underground Western town with the giant Leroy and the Ghost witches. Choose Maxis or Richtofen one final time, then both factions' Endgame charges the Pylon." },
      { n: "Origins", img: "https://static.wikia.nocookie.net/callofduty/images/b/b2/Origins_Lobby_Icon_BO2.png/revision/latest?cb=20161102222425", builds: ["Elemental Staffs/Staff of Fire", "Elemental Staffs/Staff of Ice", "Elemental Staffs/Staff of Lightning", "Elemental Staffs/Staff of Wind", "One Inch Punch"], solvers: ["piano", "ice", "wind", "fire"], q: "Little Lost Girl", url: "Little_Lost_Girl", diff: 4, players: "Co-op (2–3 ideal)", reward: "Reach Samantha — major story reset; finale cutscene", rand: true,
        blurb: "WWI France with the Primis crew, mud, giant robots and the Elemental Staffs. Build and upgrade all four staffs, then perform the ritual to free the little lost girl, Samantha. Budget 1–2 hours — it's one of the longest quests in the series." }
    ]
  },

  {
    id: "bo3", name: "Black Ops III", ix: "04", year: "2015", sub: "The Primis saga in full — bow upgrades, summoning keys, and the road to Revelations.",
    maps: [
      { n: "Shadows of Evil", img: "https://static.wikia.nocookie.net/callofduty/images/1/14/Shadows_of_Evil_Menu_Selection_BO3.png/revision/latest/scale-to-width-down/900?cb=20240702060940", builds: ["Apothicon Servant", "Apothicon Sword"], q: "Apocalypse Averted", url: "Apocalypse_Averted", diff: 4, players: "Co-op (4 recommended)", reward: "Summon and defeat the Shadow Man's plan; obtain summoning key lore", rand: true,
        blurb: "1940s Morg City with the noir crew and the Beast/Margwa monsters. Empower the gateworms, build the apothicon sword, and complete the Shadow Man's ritual." },
      { n: "The Giant", img: "https://static.wikia.nocookie.net/callofduty/images/4/4d/The_Giant_Menu_Selection_BO3.png/revision/latest/scale-to-width-down/900?cb=20240702025643", q: "Paradoxical Prologue (minor)", url: "Fly_Trap#Black_Ops_III", noee: true, diff: 1, players: "1–4",
        blurb: "A remaster of Der Riese opening the BO3 saga. No full rewarded main quest — just the classic teleporter link (a nod to the original Fly Trap) and a story-setup cutscene that plays on launch.",
        easter: "Link the three teleporters to the mainframe (as in Der Riese) to unlock Pack-a-Punch. The opening cutscene establishes Primis Richtofen's plan." },
      { n: "Der Eisendrache", img: "https://static.wikia.nocookie.net/callofduty/images/e/e4/Der_Eisendrache_Menu_Selection_BO3.png/revision/latest/scale-to-width-down/900?cb=20240702061147", builds: ["Wrath of the Ancients", "Ragnarok DG-4"], solvers: ["safe", "memory"], q: "My Brother's Keeper", url: "My_Brother%27s_Keeper", diff: 3, players: "1–4", reward: "Cutscene — Primis erase Ultimis Dempsey; rockets destroy the Moon",
        blurb: "An Austrian castle with wonder-spheres and the four elemental bows. Upgrade a bow, free the Keeper, charge the ritual circles and fire the rockets at the Moon. One upgraded bow per player is needed for the late steps (just one in solo)." },
      { n: "Zetsubou No Shima", img: "https://static.wikia.nocookie.net/callofduty/images/0/06/Zetsubou_No_Shima_Menu_Selection_BO3.png/revision/latest/scale-to-width-down/900?cb=20240702061314", builds: ["KT-4"], q: "Seeds of Doubt", url: "Seeds_of_Doubt", diff: 4, players: "Co-op (4 recommended)", reward: "Defeat the giant Thrasher; story progression", rand: true,
        blurb: "A Pacific island lab overrun with plants and the spider/Thrasher enemies. Grow the Skull of Nan Sapwe, manage the plant pods, and complete the underwater steps." },
      { n: "Gorod Krovi", img: "https://static.wikia.nocookie.net/callofduty/images/7/72/Gorod_Krovi_Menu_Selection_BO3.png/revision/latest/scale-to-width-down/900?cb=20240702061419", builds: ["GKZ-45 Mk3"], q: "Love and War", url: "Love_and_War", diff: 4, players: "Co-op (recommended)", reward: "Cutscene; key Richtofen/Maxis lore", rand: true,
        blurb: "A dragon-and-mech battlefield of Stalingrad. Tame the dragon, build the GKZ-45 Mk3, and complete the valve/soul-box steps against the Valkyrie drones." },
      { n: "Revelations", img: "https://static.wikia.nocookie.net/callofduty/images/d/de/Revelations_Menu_Selection_BO3.png/revision/latest/scale-to-width-down/900?cb=20240702061505", builds: ["Apothicon Servant"], q: "For The Good Of All  ·  A Better Tomorrow", url: "For_The_Good_Of_All", diff: 4, players: "Co-op (recommended)", reward: "Ends the Aether saga; A Better Tomorrow = 1,000,000 XP if all prior EEs done", rand: true,
        blurb: "The convergence of every map in the Aether story, hosted by the Shadow Man and Dr. Monty. Gather the gateworms and summoning key, complete the corruption-engine steps, and end the cycle." }
    ]
  },

  {
    id: "bo4", name: "Black Ops 4", ix: "05", year: "2018", sub: "Two timelines — Chaos (Voyage, IX, Dead of the Night, Ancient Evil) and Aether (Blood, Classified, Alpha Omega, Tag der Toten).",
    maps: [
      { n: "Voyage of Despair", img: "https://static.wikia.nocookie.net/callofduty/images/6/65/Voyage_loading_screen.jpg/revision/latest/scale-to-width-down/900?cb=20181026122650", builds: ["Kraken"], solvers: ["clocks"], q: "Abandon Ship", url: "Abandon_Ship", diff: 4, players: "Co-op (recommended)", reward: "Chaos-story cutscene", rand: true,
        blurb: "The RMS Titanic. The opening Chaos map — build the Kraken wonder weapon, gather the sentinel artifact's power, and complete the ship-wide ritual steps." },
      { n: "IX", img: "https://static.wikia.nocookie.net/callofduty/images/6/61/IX_Loading_Screen_BO4.jpg/revision/latest/scale-to-width-down/900?cb=20181026003523", builds: ["Death of Orion"], q: "Venerated Warrior", url: "Venerated_Warrior", diff: 3, players: "Co-op (recommended)", reward: "Chaos-story cutscene", rand: true,
        blurb: "A Roman gladiator colosseum with tiger gods and the gauntlet. Win the arena trials, empower the four animal-god statues, and complete the blood ritual." },
      { n: "Blood of the Dead", img: "https://static.wikia.nocookie.net/callofduty/images/f/f5/BOTD_Loading_Screen_BO4.jpg/revision/latest/scale-to-width-down/900?cb=20181026122702", builds: ["Spectral Shield", "Blundergat"], solvers: ["simon"], q: "Most Escape Alive", url: "Most_Escape_Alive", diff: 5, players: "1–4", reward: "Aether-story cutscene; Primis Richtofen arc", rand: true,
        blurb: "A reimagined Alcatraz (a spin on Mob of the Dead) with Primis. Use the Spectral Shield and the warden's gauntlet, complete the bridge and afterlife steps, and free the crew from the cycle." },
      { n: "Classified", img: "https://static.wikia.nocookie.net/callofduty/images/f/f0/Classified_Loading_Screen.jpg/revision/latest/scale-to-width-down/900?cb=20181218012248", q: "Main quest (reward cutscene)", url: "Classified", only: "Main Quest", diff: 3, players: "1–4",
        blurb: "A remaster of \"Five\" set in the Groom Lake / Pentagon facility with Primis. It has a main Easter egg with a cutscene reward (not listed under a single canonical name on the main-quest index). Steps mirror the Aether-saga style: power the teleporters, gather the required items, and complete the soul/ritual sequence.",
        note: "Classified isn't listed on the wiki's main-quest index under a single name; treat these as the general shape and follow the linked map page (and a current video) for the exact, ordered steps." },
      { n: "Dead of the Night", img: "https://static.wikia.nocookie.net/callofduty/images/4/4c/Dead_of_the_Night_BO4.jpg/revision/latest/scale-to-width-down/900?cb=20181208224019", builds: ["Alistair's Folly"], solvers: ["zodiac"], q: "Trial by Ordeal", url: "Trial_by_Ordeal", diff: 4, players: "Co-op (recommended)", reward: "Chaos-story cutscene", rand: true,
        blurb: "A gothic manor (with Scarlett's crew, voiced cast incl. Charles Dance/Kiefer Sutherland). Build the Alistair's Folly / Savage Impaler, manage the werewolf-style enemies, and complete the manor ritual." },
      { n: "Ancient Evil", img: "https://static.wikia.nocookie.net/callofduty/images/6/6e/AncientEvil_LoadingScreen_Zombies_BO4.jpg/revision/latest/scale-to-width-down/900?cb=20190327093059", q: "Greek Tragedy", url: "Greek_Tragedy", diff: 4, players: "Co-op (recommended)", reward: "Final Chaos-story cutscene", rand: true,
        blurb: "Delphi, Greece — the Chaos finale with the Oracle, medusa-style enemies and the gods. Empower the relics, complete the constellation steps, and confront the divine forces." },
      { n: "Alpha Omega", img: "https://static.wikia.nocookie.net/callofduty/images/2/26/AlphaOmega_LoadingScreen_BO4.png/revision/latest/scale-to-width-down/900?cb=20190718105320", builds: ["GKZ-45 Mk3"], solvers: ["punch"], q: "Electromagnetic Awakening Party", url: "Electromagnetic_Awakening_Party", diff: 4, players: "1–4", reward: "Aether-story cutscene", rand: true,
        blurb: "Nuketown / Camp Edward with both Primis and Ultimis crews. Build the Ray Gun Mk3, manage the perk-stealing enemies, and complete the bunker ritual." },
      { n: "Tag der Toten", img: "https://static.wikia.nocookie.net/callofduty/images/e/ee/TagDerToten_LoadingScreen_BO4.png/revision/latest/scale-to-width-down/900?cb=20190927170817", builds: ["Tundragun"], q: "Salvation Lies Above", url: "Salvation_Lies_Above", diff: 5, players: "1–4", reward: "Ends the Aether saga (the true finale)", rand: true,
        blurb: "A reimagined Call of the Dead (Siberian facility) with Primis. The grand conclusion of the entire Aether storyline — free the souls, complete the lighthouse/ship steps, and end the cycle for good." }
    ]
  }
];
