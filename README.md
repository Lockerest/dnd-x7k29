# The Curse of the Golden Wave: table tool

Private browser tool for the campaign: a React + TypeScript app. It replaced the
original single-file page, which is kept as a backup.

## What is where

| Path | What it is |
|---|---|
| `app/` | The React + TypeScript app (Vite), the one players use. Published at the site root. |
| `classic/index.html` | The old single-file page, kept as a backup at `/classic/`. The parity tests still compare the app against it. |
| `app/src/data/` | Game data: classes, skill sets, themes, ability sounds, cinematic preset. |
| `app/src/logic/` | Game rules as typed functions (no screen code): stamina, health, combat, phases, skills, cinematic, audio, ability board and reference, icons, map geometry, the play table, sheet actions. |
| `app/src/**/*.test.ts(x)` | Unit tests for the new app (100% coverage required). |
| `app/src/ui/` | React screens (`Game.tsx` picks the screen; `screens/` holds each one). |
| `app/src/db/`, `app/src/state/`, `app/src/audio/` | Database client and live stream, game store, saved session and preferences, refresh loop, lazy theme and sound loader. |
| `app/e2e/parity/` | Parity tests: the new rules and data layer must give the same answers as the live page. |
| `app/e2e/next/` | The built new app tested in a real browser, served like GitHub Pages. |
| `app/e2e/rules/` | Unit tests for the live page's game rules (stamina, HP, dice, combat, phases, skills, audio, cinematic). |
| `app/e2e/legacy.spec.ts` | Smoke tests for whole flows on the live page. |
| `app/e2e/harness.ts` | Opens the live page with a fake in-memory Firebase for those tests. |
| `.github/workflows/pages.yml` | Checks, builds and publishes everything to GitHub Pages. |

## How publishing works

Every push to `main` runs the checks (type check, unit tests with coverage, rule
and smoke tests on the live page), builds the new app and publishes:

- `https://<you>.github.io/<repo>/` → the app (unchanged link)
- `https://<you>.github.io/<repo>/classic/` → the old page, as a backup
- `https://<you>.github.io/<repo>/next/` → forwards to the app (the old preview address)

If a check fails, nothing is published and the previous version stays online.
You can see each run under the repository's **Actions** tab.

## Working on the new app (optional, needs Node 22)

```
cd app
npm ci
npm run dev        # local preview
npm test               # unit tests for the new app
npm run test:coverage  # same, with the 100% coverage gate
npm run test:e2e       # builds, then rule, parity, smoke and built-app tests
npm run build
```

## Migration phases

1. Safety net: smoke tests on the live page. **Done.**
2. Scaffold and deploy: React app at `/next/`. **Done.**
3. Move pure logic (dice, damage, phases, cinematic script, skill sets, sounds) into tested modules. **Done.**
4. Data layer and state: Firebase module, store, lazy loading of themes and sounds. **Done.**
5. Screens, one at a time. **Done.** app shell and header, joining (player, table display,
   Game Master with PIN), creating a character, waiting for approval, taking over a character from
   another device, the GM's join and device requests, the GM's Enemies panel and enemy editor
   (stats, phase gates and next-phase sheets, themes, skills and skill sets, cinematic script) and the
   cinematic itself, shared with every device, and the character sheets (HP, flasks, stamina, rests
   at altars and bonfires with the Golden Wave and world reset, reviving, shield, parry, armor,
   mounts, abilities with their costs and dice, attunements, stats, conditions, notes, log), the
   ability board (the GM's editor with the default and 9-class boards, drawn icons, what players
   see; players equipping and attuning at an altar, bonfire or guild), the reference table, and the
   play table part 1: the map (picture, grid, walls and doors, altars, bonfires and guilds, pins,
   fog, tokens with pictures, tombstones and effects, movement squares), placing and moving heroes
   and monsters (stamina in combat, carried monsters, fog revealed), jumping off a monster, the
   GM's round, rest and combat buttons, everyone's status boxes, quick actions, helping allies up,
   doors, the hidden-words list, choosing and showing maps, and the projector view; and the play
   table part 2a: initiative and turn order (start, roll, begin, next turn with new rounds, a
   player's End turn, end combat); and part 2b: attacks (the action menu on a tapped target, light,
   heavy and ability attacks, charged abilities, counter-attacks, monster skills, area and special
   attacks, push, mount, pick up and throw, the defender's 3-second dodge/parry prompt with readied
   reactions, damage, poise and stagger, phase gates and phase swaps, the "Roll for initiative!"
   call to players); and part 2d: dice (the Dice card with how many, bonus, stat, dice style and the
   GM's Secret box, the shared log, the 3D dice with the CSS dice fallback, other players' rolls
   shown on every screen, attacks and abilities waiting for their dice like on the live page).
   Part 2e: sound and scenes (the synthesised attack sounds, the GM's uploaded clips and ability
   sounds when they exist, the attack scenes with the 2.5D camera, the Golden Wave, cinematic beat
   sounds, and the Attack scenes, 2.5D camera, Sound and Volume settings, shared with the live page).
   Part 2f: the GM's map tools (new maps from a picture or a Dungeondraft export, rename, delete,
   squares across, grid, walls by dragging, fog on/off with reveal and hide by dragging, altars,
   bonfires, guilds, doors, pins with party travel, the arrival point, the "you are here" overview,
   and the altar, bonfire and guild icons). Part 2g: pictures (portraits and token icons for heroes
   and monsters, boss art, monster skill icons, ability icons), resized exactly like the live page.
   Part 2h: the enemy extras (a monster's turn played by the computer, the spawn point, the boss
   intro on every screen, by itself when combat begins or a boss changes phase, battle music from
   the boss themes, a skill's own sound). Part 2i: the GM's test lab (any attack scene or the Golden
   Wave on the GM's screen only) and sound tools (clips for each sound slot, ability sounds from the
   web or from files, the reverb, and boss themes: upload, play, remove, import from the web, add
   another boss). Every part of the live page now exists in the new app.
6. Cutover: the new app becomes the root, the old file is kept as a backup at `/classic/`. **Done** (1.0.0).
   Saved logins carry over (the app now uses the old page's saved-session names).
7. Cleanup and new features: the parity checks now ignore content added since the cutover
   (1.0.1). "Import icons" on the ability board: many pictures at once, each matched by its
   file name to the board abilities and monster skills of that name (1.1.0). Cutscene video link on a boss (1.2.0):
   it plays full screen on every device instead of the cinematic text (with sound when the
   browser allows, muted otherwise; a click skips it); "Use the Aethelric sword-slam clip"
   fills in the Seedance cave-collapse clip. Video or text, never both (1.2.1).
   Phase 7 is done.
8. Bosses. The Nameless King's three skill sets (storm rider, on foot with Storm's Wager
   and Lightning Reprisal, cloud dragon) with a sound for every move; a new Chain Pull
   sound for Aethelric (1.3.0). Changed entries are listed in `app/e2e/parity/kept.ts`.
   His 18 skill icons (Shōryū the Ancestral Dragon as his mount; Wingbeat Gale became
   Coiling Gale) and "Import boss icons from web" on the ability board (1.4.0).
   The GM's Boss abilities list under Reference: every boss move by phase with its icon,
   damage, reach, what it does and the GM's own note (saved under `skdesc/`); four
   Nameless King icons redone; Aethelric's and Arachne's icons added to the web import (1.5.0).
   The Boss abilities list folds away (folded by default), every boss move has a description
   and a ▶ sound button; the Enemies card folds away; phase sheets not being fought show only
   their name (1.6.0). The class abilities Reference folds the same way (1.6.1).
   Kernunos's 17 icons; his phase 3 (rooted) set also carries all his phase 2 moves (1.7.0).
   Ability and boss move pictures open big when clicked (Reference and Boss abilities); two
   Kernunos icons redone as a four-legged centaur (1.7.1).
   New icons for all 123 class abilities (9 classes) in the same ink-and-wash style as the
   bosses; "Import icons from web" saves them on the ability board, Golden versions included,
   in place of the older pictures (1.8.0). The 16 starting abilities of Fighter, Archer, Mage
   and Thief got theirs too; class pictures open big at full sharpness; the Reference shows each
   Golden version as its own row with its icon (1.8.1).
   The 27 Golden abilities have their own icons, with the ability itself turned gold; "Import
   icons from web" puts them on the Golden versions (1.9.0). The class Reference has a ▶
   sound button on every ability that has a sound, Golden versions included (1.10.0).
   The Reference shows players every ability of the class, whatever their level; while words
   are hidden, the hidden words show as black bars and, with "golden" hidden, Golden versions
   stay out (1.11.0). A hidden word hides its whole clause ("Once per altar rest") (1.11.1).
   Two new classes, 11 in all: the Hexblade (a living bone khopesh that feeds on blood; her stronger
   versions are Crimson) and the Duelist (parries, counters and Flow), each with 15 abilities, icons
   and sounds. Every class has its own class rules at the top of its Reference page (the Hexblade's
   Hunger is GM only). "Add new class abilities" adds them to a saved board without changing it (1.12.0).
   The Hexblade's Blade Guard icon redone: the bone blade now coils around her (1.12.1).
   Odi'ram, the fire titan: three phase sheets (titan, unbound, blue fire) with his Embers rule,
   18 moves with descriptions, icons and sounds on the GM's Boss abilities list (1.13.0).
   Xibalba, the living void: three phase sheets (rift, brood, singularity) with her Gravity Field
   and limb combos, 17 moves with icons and sounds. Odi'ram's Embers burst at 4, at 2 in blue fire (1.14.0).
   Izat'al, the final boss: sorceress, the debt (six-headed dragon) and the monster, with her
   contract and crystal rules, the Echoes of the fallen bosses and The Last Breath, 19 moves with
   icons and sounds. Every main boss now has a full sheet (1.15.0).
   Izat'al's phase 2 comes in four versions, one per outcome for Arachne and Odi'ram (both spared,
   one fell, both fell, which adds Cinder Web); Crowned Fang redone with all six heads (1.15.1).
   Boss abilities list: each move's description and note now run across the full width under it (1.15.2).
   Encounters (GM, under Enemies): save placed enemies as a ready-made group in a region folder, with their phase sheets and pictures; Deploy puts a copy on the map on screen in the same formation (spawn points set), Clear removes it. Saved encounters are never loaded until the list is opened (1.16.0).
   Table view (projector): "Miniatures on the table" draws every standing token as a plain black square so no light lands on painted minis, and "Turn the picture" (90°, 180°, 270°) lays the map along the table; real size keeps its millimetres when turned (1.17.0).
   Hero balance: stamina comes back only after a turn without abilities (light attacks, moving, dodging and drinking let you catch your breath); changing a hero's level applies growth automatically (+10% base HP and +5% base stamina per level, +2 attack stat at levels 2, 4 and 8, keeping the revival curse's share) (1.18.0).
   The Jailer (Calden's Keep halfway boss): skill set with 6 moves and GM rules, icons and sounds (1.18.1).
   Remade Triumvirate and Dark Elf High Priestess (Arachne's halfway duo): two skill sets with GM rules, icons and sounds (1.18.2).
   The Corrupted Idol (Kernunos's halfway boss): skill set with 6 moves and GM rules, icons and sounds (1.18.3).
   Alithrax, the Corrupted Dragon (Sky halfway boss): skill set with 6 moves and GM rules, icons and sounds (1.18.4).
   The Great Yokai (Izat'al's right hand, halfway boss of her kingdom): skill set with 6 moves and GM rules, icons and sounds (1.18.5).
   Azael (Odi'ram's halfway boss): two phases, two actions per turn, with GM rules, icons and sounds (1.18.6).
   The void's gauntlet: Yesod, the Infinite Witness, Tiferet, the Perfect Balance, and Zarael, the Faceless Queen (two phases), escalating toward Xibalba, with GM rules, icons and sounds. All halfway bosses done. Enemy sheets get a Stats menu that fills name, HP, AC, size, attack bonus, speed and rank from a boss preset (1.19.0).
   Every ability rewritten with exact rules (what it does, what it can't do, when it ends), with a How abilities work and a How boss moves work guide; Rending Combo, Triple Volley, Cutting Flurry, Tempest Lances, Sigil Volley and Twin Fang roll each hit on its own; Iron Stance ends when you move (1.20.0).
   A GM's pass on the ability rules: natural 1s, area saves (10 + attack bonus), damage x10 on the whole total, reactions, free attacks, stacking and conditions in the How abilities work guide; Thousand Cuts bleed stacks, Punish's off-balance, Dodge Roll vs saves, and parries that still take half spelled out (1.20.1).
   Signature weapons and accessories: each hero keeps one weapon (named by the player) whose light and heavy attacks grow by tier as the GM reforges it after Arachne, the Nameless King and Xibalba; rings and amulets the GM gives out, any two worn, with their effects applied to the sheet and the rolls (1.21.0).
   Weapon names are the GM's to give, as a reward at the first reforge; players see their weapon as unnamed until then (1.21.1).
   First secret boss: Desidia, Lady of Slumber (frozen region, level 3), two phases with a Slumber mechanic (drowsiness lowers stamina regen, three stacks and you fall asleep; torches help), shackled sleepers to free, and phase 2 summoning the nightmares; her own icons, sounds and Stats entries (1.22.0).
   Desidia's phase 2 is her panic: the nightmares met as normal enemies in the frozen region return as elites (+50% HP, +1 AC, +1 to attack until their own sheets exist) (1.22.1).
   Desidia's phase 2 calls three fixed horrors as mini-bosses at 75%, 50% and 25% HP (Dream Eater, Bogeyman, Nightmare Aberration) instead of random elites; her phase 2 HP drops to 1,200 to make room for them (1.22.2).
   The other four secret bosses, each with two phases, their own icons, sounds and Stats entries: Iniha Yunvra the Drow Queen (Arachne's caves, level 4; puppet strings and magical darkness, then the Brood Mother with her egg clutch), Cadmus the Exhumed (Kernunos's forgotten kingdom, level 5; then the throne wakes with three breakable parts and three actions a turn), Aldrich, Devourer of Gods (the Sky mountains, level 7; a healing choir, then the devoured gods break through and Golden abilities hurt him more) and Tenjin (Odi'ram's lands, level 8; guards the red crystal, then red thunder) (1.23.0).
   Aldrich's Gorge now bites heroes slowed by Molten Gold or knocked prone (no one is swallowed in his phase 2) (1.23.1).
   Danger zones: a new GM map tool paints pulsing squares (1x1 to 6x6) in a ready colour (gold, fire, blood, frost, poison, void) or any colour, seen by everyone on the map and the projector, to show where telegraphed and lingering boss moves land; tap a zone to remove it, or clear them all (1.24.0).
   The Stats menu now has every main boss phase too (Aethelric to Izat'al, tuned to each region's level), and every boss preset is Unique so bosses stay dead after an altar rest (1.24.1).
   The Frozen North's enemies: Revenant Phalanx, Revenant Courtier, Accursed Servant, Necrolyte and Revenant Hound, plus two mini-bosses (Morwen, the Shadow of Calden, who stalks the party across two meetings, and the Knight of the Gravid Moon at the Inner Court gate), each with its own move icons and sounds. The Stats menu is now grouped: bosses, then each region's enemies (1.25.0).
   Desidia's nightmares join the Frozen North: Lullaby Gent, Priest of Slumber, Flickering Knight, Horror Summoner (its wraith breaks free as a Shackled Horror when it dies), Shackled Horror, Sleeping Deceit and the Timekeeper Hag, plus her three horrors (Bogeyman, Dream Eater, Nightmare Aberration) and her guardian, the Insomnia Beast, each built from its miniature with its own move icons and sounds (1.26.0).
   Alithrax's Tendril Maw has a new icon drawn from his portrait (three eyes, tendril beard) (1.26.1).
   The Caves of Ifstrid's first enemy: the All-seeing Ooze, an elite that is Arachne's living eye (marks heroes for its allies, swallows one hero at a time, and no one can hide near it), with its own move icons and sounds (1.27.0).
   The Mapinguari Demon joins the Caves of Ifstrid: a large common brute whose belly tentacles grab a hero for its belly maw to bite, with its own move icons and sounds (1.27.1).
   Three more Caves of Ifstrid enemies, each with its own move icons and sounds: the Arachnid Priestess (a drow caster whose pale venom slows, then paralyses a hero already slowed, and who sends a tide of spiderlings that fire burns away), Arachne's Sentinel (an elite that drops from the ceiling, and hears anyone stepping on her webs) and the Spiderwere (lassoes a hero with silk, reels them in and bites) (1.28.0).
   Four more Caves of Ifstrid enemies, each with its own move icons and sounds: the Cursed Drider (elite; a dwarf who broke a deal with Arachne, axes and pinning legs, whispers a secret when it dies), the Arachnophobic Horror (mini-boss; a knot of scythe legs that impales and lifts heroes, and sheds two Leg Swarms at half HP), the Ghostweb Specter (half damage from weapon attacks; its ghost-silk web doesn't burn) and the Arthropod Myrmidon (elite; double-bladed glaive with a counter-stance) (1.29.0).
   Two more Caves of Ifstrid enemies, each with its own move icons and sounds: the Dark Elf Arachneborn (elite squad of 2-3; blind, they flank and herd heroes, and can't sense a hero who stands still) and the Fleshsmith's Daughter (mini-boss; many arms, mends herself with corpses, her seams burst at half HP) (1.30.0).
   Region music: the GM picks a background track on the Dice card (Frozen North snowy forest, Calden's Keep inside, Desidia's dream-wing, Caves of Ifstrid); it loops on the GM's screen, fades out and pauses while a boss theme plays, and fades back in after (1.31.0).
   The Thief class is now the Assassin, and its level 1 Pilfer is now Garrote (a wire grab from behind: restrained, silenced, bleeds each turn), with its own icon and sound; heroes, boards and equipped abilities saved before load as Assassin and Garrote (1.32.0).
   The Drow Queen's caves, finishing the Caves of Ifstrid, each with its own move icons and sounds: Cloaker (elite ambusher that wraps a hero), Basilisk (elite; petrifying gaze, look away or turn to stone), the Drider Exile (guardian; the Queen's fallen favourite), Drow Warriors (female: venom and shadow steps; male: hamstring cuts and guarding), Drow Priestess (elite healer with a snake scourge), Drow Arachnomancer (mini-boss; spider swarms) and the Bulette (mini-boss; burrows and erupts under the party) (1.33.0).
   Kernunos's forest (the Wilds), part 1, each with its own move icons and sounds, using a new rot rule (Rotting, fast vivid green rot that blocks healing): Thornweave Dryads (claws, root orb, bow, blades), Naelithir Gladeguard knights (elites), the Four Wardens (Oakendryad guardians, one per forest gate), Miranil Gladehunters (centaur and rider elites), Wildpact Wyrdstriders, Baby Cockatrice and Cockatrice (mini-boss; Calcify turns heroes to stone), Jackalope and Dire Jackalope (mini-boss; spills the warren), Werewolf Kin and their Alpha (mini-boss; the unfinished change) (1.34.0).
   An altar theme (piano, violin and humming, bittersweet) joins the Region music box as "Altar (rest)" (1.34.1).
   The Wilds done: Cadmus's forgotten kingdom (Gravebound) with its own move icons and sounds: Fleshgrafted Bailiffs (elites; grafted flesh heals unless burned), Fleshgrafted Wardens (elites; many hands, two moves a turn), Gravebound Reverends (priests who raise the fallen) and Gravebound Watchmen (soldiers who get back up) (1.35.0).
   The Sky (Jotunheim) done, each with its own move icons and sounds, using a new storm rule (Stormmarked: golden lightning hits harder on marked heroes and jumps between heroes who stand close; kneel on stone to ground it): the Harpy Brood (Harpy Margravine mini-boss with her eggs, the Wailing Matron guardian with her long neck, Brood Harpies, Harpy Hatchlings), the Vilefang Basilisk guardian (drinks the storm), and Aldrich's Congregation with its own gold rule (Gilded: gold leaf hides half of each hit until it cracks): Azerian Bishops, Choirmasters (mini-boss pair), Church Elders and Church Choristers (1.36.0).
   Muspelheim (Odi'ram's kingdom) done, using his own fire rule everywhere (Embers: fire stacks Embers, 4 burst for 10% max HP; cool off on obsidian or in water): the Bright-Winged Herald (mini-boss, wings spread or folded), Slag Imps (short fuse), Pyre Imps (ride the fire), Coalgrin Imps (hot potato), the Bullman Overseer (bait the charge), Ashmaw Hounds (hunt the hottest hero), Magma Mephits (high perch), the Caldera Horror (guardian, break the faces), Ashfeather Seraphs (winding momentum), the Two-Throated Executioner (mini-boss, the Condemned) and the Many-Eyed Cherub (look away). Some icons and sounds still to come (1.37.0).
   Muspelheim's missing move icons (42) and sounds (21) added; every Muspelheim move now has its own icon and sound (1.37.1).
   Ginnungagap (the Void, Xibalba's region) enemies, using Xibalba's own gravity as the region rule (Void Drag: void moves add Drag, -1 speed and longer pulls each; 3 = Held Down; anchor to a pillar to shed it): Faceless Watchers (cleaver and shield, blades; blind, they only attack heroes they hear), the Lidless Cherub (its gaze shows the Watchers where you are; split it open and it bites) and the Arch Watcher (guardian before Xibalba; the Held Eye, feed it back to him). Key icons and a sound for every move (1.38.0).
   Alfheim (Izat'al's golden city, level 9-10) enemies, with the Golden Wave itself as the region rule (Fading: golden moves add Fade, -1 WIS saves each and heal the enemy 50; 3 = Hollowed, no reactions and one ability forgotten; say a memory aloud to wake). Unchained Dynasty army: the Immortal General (guardian, Deathless), Oni Colossi (kanabo, rope), Immortal Vanguard boar riders (axe, spear, bow; Momentum), Immortal Shieldbearer, Reaver, Archer, War Drummer and Captain. Draconians (Golden Death): Slayer, General (mini-boss, the Heir's Tell), Spellblade, Terror (mini-boss, Feeds on Fear), Stalker (hides among the citizens); and Oweyn, the Dread Mountain (arena mini-boss, Avalanche). Elites echo the earlier regions' rules. Key icons and a sound for every move (1.39.0).
   Region music for every area: the Drow Queen's caves, Vanaheim, Cadmus's forgotten kingdom, Jotunheim, Aldrich's golden palace, Muspelheim, Ginnungagap and Alfheim join the Region music box (1.39.1).
   Vanaheim's region track redone with Lyria (no more silent opening) (1.39.2).
   Music for everything, all with Lyria: themes for the 9 halfway and 5 secret bosses (the void trio grows more menacing toward Xibalba), every region track remade, and new tracks for the Niflheim village and the NPCs (the Fateweaver, Thubacane, Sorana, Briszt, each Noctis sister and their duet) (1.40.0).
   Phase-change cutscenes: 19 short clips (every main boss phase change, the 5 secret bosses, Azael and Zarael). Pick one in a boss sheet's "Phase-change clip" list, then press Play cinematic at the gate (1.41.0).
   Projector map buttons: mark a map as the World map or a Region map in the map tools (regions stay locked until the GM unlocks them); the projector gets World map, Region map and Full screen buttons (1.42.0).
   Boss sizes for the 50 mm minis: Arachne's spider form, Xibalba and the Nameless King on his dragon are 4x4; the Nameless King on foot is a 3x3 giant; Tenjin 3x3; Azael 2x2 (1.42.1).
   Odi'ram is 4x4 in all three phases, for the Loot Studios Lord of Rage mini (1.42.2).
   The Corrupted Idol and Zarael stay 3x3 after all (her 75 mm base; the Idol's base is about 6 human bases wide) (1.42.4).
   The Castellan twins replace the starved yeti: the Exiled Castellan roams Calden's forest (elite, 450 HP, stays dead) and his brother, the Castellan of the Shattered Gate, holds the Keep's broken gate (mini-boss, 900 HP); both 2x2, with icons and sounds (1.43.0).
   True Form: at weapon tier 4 a hero's Golden abilities become True (no HP cost, same stamina, one die less, can harm Izat'al; Crimson stays). Climbing: the Mount button is now Climb, only on 3x3+ creatures that can be climbed; one roll (d20 + STR or DEX + proficiency vs 10 + its attack bonus), a miss still gets on but hurts 1d6 per 5 missed (max 3d6); advantage on attacks from on top; each big creature shows its climb spot (Odi'ram: 1 Ember + 1d6 fire a turn) (1.44.0).
   Balance pass for a party of 4: every class has 1.5x HP (heroes dropped in about 2 hits everywhere); Assassin Backstab loses its own +2d6 and Sneak Attack is 1d6/2d6/3d6 (level 1 burst 7d6 -> 4d6); Mage Firebolt 2d8, Ember Burst 4d6 in a 3-square radius; Piercing Shot, Tempest Lances and Guard Break cost 1 less; no surprise one-shots (Aethelric's Frostbite Cleave 3d8, Shattering Wave 4d6; Kernunos's Bursting Pods 4d8, Vomit of Decay 5d6); Izat'al AC 21 (19 with the blue crystal), was Tiamat's 25. Saved boards with the old numbers update themselves (1.45.0).
   Mörk Borg switch (GM, Initiative card): enemies never roll to hit, their attacks land unless the hero dodges or parries against 10 + their bonus, and Dodge and Parry cost half. Tactics: every enemy and boss has a short Tactics line (who it targets, terrain and allies, when it flees or fights to the end) under its name in Boss abilities (1.46.0).
   Defier's Rules replace the Mörk Borg switch (GM, Initiative card: "Combat rules"): monsters never roll, heroes dodge (one free a round, then 20, 30, 40... stamina), parry (15, or 25 with a counter-attack) or take it; armour soaks (AC - 10) x 5 of every hit; a hero's near miss grazes (by 1-2 half damage, by 3-5 the stat bonus). The GM glossary has the exhausted-hero rule for taunts (1.47.0).
   A Copy button on every enemy (same moves, stats and pictures, full HP, numbered name); regions use their Norse names (Niflheim, Svartalfheim, Vanaheim, Jotunheim) in the Boss abilities tabs, Stats menu, region music and encounter folders; Yesod calls Lidless Cherubs (1.48.0).
   Defier's Rules tuned (his friend's ideas): dodges cost 5, then 15, 25, 35... (never free); parry 20, parry and counter 30 (flat); Brace replaces "Take it" (free: armour soaks 10 more, the move's pushes and knock-downs don't apply; exhausted heroes brace automatically); the sheet shows Armour next to AC (1.49.0).
   Mini sizes from the story: Aethelric 3x3 in all three fights, Morwen 1x1 (1.49.1).
   Import pictures (GM, Enemies panel): pick many portraits at once; each file is matched by name to the enemies and heroes on the table (or a hero's class) and saved as their portrait and token icon; a last word "portrait", "icon"/"token" or "art" sets only that (1.50.0).
   The void echoes: 5 echoes in two versions each (void: backwards and layered; bell tower: clear), in the Dice card's Region music list; they play once. His recorded voices for Calden and Bramwell, designed ElevenLabs voices for Izat'al, Morwen, Zarael and Xibalba (1.51.0).
   Picture library: "Import pictures" now saves every picture under its file name (piclib), and any enemy or hero added later with no portrait, token icon or boss art of its own gets the one of its name automatically (1.52.0).
   Full review: Morwen 1x1 in her rules; the Gladeguard knights are elites again in their rules (600 HP, AC 16, a key each, the quarter rots with the Warden); Oakendryad levels; Kernunos's Rot Claw gives Rotting and his rooted phase has four roots to cut; the Nameless King's lightning Stormmarks; Azael level 7-8; Odi'ram's choice at 5%; Izat'al: Golden abilities can't hurt her, phase 3 at half the dragon's HP with Briszt, and the blade can be carried by anyone without a Hexblade; Tether Dash 5 squares (1.53.0).
   Every pose has its own sheet name for pictures ("Immortal Vanguard, axe", "Thornweave Dryad, bow"...); the Gravebound and Gladehunter poses got their own Stats presets (1.53.1).
   SOLO MODE (Initiative card switch): the GM plays every hero from one screen (Add hero on the Sheet view, Roll everyone for initiative, every hero's dodge/parry prompt with 12 seconds) and the computer plays each monster's turn by itself, showing what its move does; auto turns skip rules-only moves (1.54.0).
   Portrait peek: the token under the mouse (or the last one tapped) shows its portrait top left, on that screen only; hidden monsters stay hidden from players (1.55.0).
   Tiferet's two half sheets are named "Tiferet, left half" and "Tiferet, right half", so one "Tiferet.png" gives both their pictures (1.55.1).
   Weapon names: each vocation's plain weapon at tier 1 ("Broadsword and dagger"), the ancestor's name from tier 2 ("Mirelle"), or the GM's own; the take-over list shows each hero's name, vocation and level (1.56.0).
   Bestiary picker (Enemies panel): pick a region, then a Common, a Boss or the End boss, and it is added at once with its stats, moves, theme and phase clip, every phase linked behind it (later phases stay out of the list until "Show later phases"). Heroes get their story name by default (the Fighter picks Torvald or Valeria); portrait taps work on phones; the per-sheet Icon and Portrait buttons are gone (use Import pictures) (1.57.0).
   Ally switch: any enemy sheet can be flipped to "Side: ally" (green token, players can't target it, auto turns and solo mode leave it to the GM); Azuri, the Wingless (Jotunheim, sparring test) added to the bestiary (1.58.0).
   Azuri's own move icons, painted from her portrait (1.58.1).
   Faster sync: every save stamps meta/tick and every screen follows it live, so changes show on the other screens in well under a second (the 3-second refresh stays as a fallback) (1.59.0).
   Attack scenes: the purple synthwave stage and its scrolling gold grid are gone; the scene now shows the battle map on screen, blurred, behind the fighters, with drifting dust (a dark warm stage when no map is shown) (1.59.1).
   Monster turns: on its own turn in combat a monster walks only as far as its speed (the highlighted area shrinks as it moves, like a hero's) and has 2 actions; after the second its turn ends by itself. Its menu is now the light attack plus its own skills (no heavy, area, special or push). Players get an End turn button in Quick actions, the flask works only on your own turn in combat, and ability pictures load on the table screen without visiting Abilities first (1.60.0).
   Saves and Blood Mark: a monster move that names a save ("DEX save for half") now rolls that save for each hero against 10 + its attack bonus and logs it (half, none or full damage; after an attack roll it decides only the effect). Every hero ability now logs what it does. Blood Mark asks for a tap on the enemy (within 6 squares), lasts 3 rounds, and her hits on it add +1d4 and heal her 20, shown in the log (1.61.0).
   Conditions: when a hero fails a monster's save (or takes a hit that says so) the move's slowed, poisoned, restrained, frightened, blinded, silenced, Rotting, burning, staggered or prone goes on their sheet by itself, counts down each round and shows a small looping animation on their token (boot and purple arrow, green bubbles and skull, pulsing rot ring, chains, flames...). Slowed halves speed, restrained stops it, poisoned/frightened/blinded attack at disadvantage, Rotting blocks flasks and heals, rot and burning deal 1d6 x10 each round. The GM adds or removes any condition by hand on the status card (1.62.0).
   Exhaustion lasts 1 round (was 2): a hero who runs out of stamina is free again at the start of the next round (backup page too). New GM switch on the Initiative card, "Party: 4 heroes / 5 heroes": with 5, every enemy on the table (and every one added later) gets 25% more HP, and switching back undoes it (1.63.0).
   NPC music names now say Thubacaine, Seraphyn Noctis and Vesryn Noctis (1.63.1).
   The projector's real-size view no longer slides with the party (it centres once; Center on party re-centres); tapping a token pins its portrait with a "Bigger" button; phones get map zoom (−/+, Center on me) with scroll-safe taps (1.64.0).
   Live-test fixes: the GM can roll initiative for an absent player's hero; quick taps on HP buttons no longer get lost (a refresh that overlaps a save is skipped); a boss brought to 0 by hand shows "Start this phase" on its next sheet; "View as player" shows the players' table; a tapped portrait fades after 6 s; the Defier's Rules help text has the current dodge/parry/brace costs (1.64.1).
   Attack scenes: darker blurred backdrop and more solid portraits (no more washed-out look); portraits are now saved at 720 x 960 so "Bigger" stays sharp (re-import pictures to upgrade old ones); "Center on selected" is greyed out until a unit is picked (1.64.2).
   French comes last, after the story and balancing.

New bosses, skill sets, themes and ability sounds go in `app/src/data/` only. The parity
tests compare the app with `classic/index.html` on what the backup already has: those
entries must stay as they were, and anything added since the cutover is left out of the
comparison (`app/e2e/parity/kept.ts`). So the backup never needs updating.
