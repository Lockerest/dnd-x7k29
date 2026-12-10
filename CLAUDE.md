# The Curse of the Golden Wave — project notes for Claude

Dionny's private TTRPG table tool (React + TypeScript in `app/`, published by GitHub Actions to
lockerest.github.io/dnd-x7k29 on every push to `main`). Read this first in any new chat: it keeps
the game's identity, art style and working habits the same from one chat to the next.

## Working habits (Dionny's standing instructions)
- Do everything and publish right away; no confirmation needed for routine work.
- For NEW enemies or bosses: he sends mini photos one at a time. Reply with the Gemini portrait prompt
  first, then the move list (HP/AC/size), and build it right away without asking for approval. He
  reviews after the build and asks for changes if needed.
- He makes portraits himself with Gemini and keeps them on his Discord; they are not in the app.
  He doesn't need to send results back unless something looks wrong.
- Opportunity attacks stay manual. Players never see icons or "Golden" spoilers; only the GM does.
- Keep replies short and in plain words; he reads on his phone.

## Tone and story identity (keep it)
- Dark, cruel, Souls-like: Izat'al's Golden Wave wipes memories and drains souls; bosses are tragic
  or monstrous, never cartoonish. Revival curse and altars are secret from the players.
- Regions in order: Niflheim (Calden's Keep, Aethelric) → Svartalfheim (Arachne) → Vanaheim (Kernunos)
  → Jotunheim (Nameless King) → Muspelheim (Odi'ram) → Ginnungagap (Xibalba) → Alfheim (Izat'al).
- The region guide (Claude Doc "Solaris: Region Guide & Soundtrack Briefs") holds each region's mood.

## Art style (icons and portraits)
- Ability icons: Creative Claw `image/nano-banana-2`, 1:1, 12 credits, with
  `image_url` = https://cdn.creativeclaw.co/u/59c4c4dc/images/b1afd9d4-3f31-4d5c-ae75-4ebe932e4d67.jpg
  and the prompt: "Create a NEW square ability icon. Style from the reference image only: muted painted
  dark fantasy ink-and-wash, dark vignette background, no text, no border. Subject: <one concrete image
  of the move, using the creature's real look and colours>."
- Gemini portrait prompts: "Using the attached miniature photo as the exact reference, create a portrait
  of ONLY ONE figure: <which one>. Remove the others. Keep pose and every sculpted detail; do not add or
  remove parts." Then a colour list per part, a setting line (frozen keep: frost, cold blue moonlight;
  Desidia's things: violet mist), and "Mood: … Painterly dark fantasy illustration, muted colours,
  strong contrast, full body visible, centred, no base, no text, no border."
  Tell him to crop multi-view photos to the front view (two views make Gemini draw two creatures).
- Caves of Ifstrid portraits: dark cave stone in charcoal and slate grey, pale white silk webs everywhere,
  dim cold light, faint pale-teal bioluminescence. Arachne's venom is dull and pale (milky grey-green, almost
  bone), never vivid green (that's Kernunos). Remade/Fleshsmith creatures: raw stitched flesh, dried blood,
  rusted iron. Drow: match the Drow Queen's portrait, natural skin tones (not purple); where a sculpt is
  bare-chested, add a chainmail top in a tone that blends with the skin (not extra armour).
- Sounds: Creative Claw `generate_sound_effect` (ElevenLabs), 1.5–4 s, 1–2 credits; "No voice, no music".
- Music: use Creative Claw `music/lyria-3.5` (about 16 credits for 3 minutes, max ~3 min) by default. ElevenLabs Music
  costs about 120 credits for 4 minutes: use it only if he asks for a track longer than 3 minutes. Ask the music to start
  right away (one ElevenLabs track had 78 s of silence at the start).
- Region music: `REGION_TRACKS` in `app/src/data/audio.ts` (same AUDIO_BASE/id format as boss themes); the GM picks
  one in the Dice card's "Region music" box. It streams and loops on the GM's screen only (`app/src/ui/sound/region.ts`),
  fades out and pauses while a boss theme plays, then fades back in. Tracks so far: Frozen North (snowy forest),
  Calden's Keep (inside), Desidia's dream-wing, Caves of Ifstrid, Drow Queen's caves, Vanaheim, Cadmus's forgotten kingdom, Jotunheim, Aldrich's golden palace,
  Muspelheim (Tenjin's area shares it), Ginnungagap, Alfheim, "Altar (rest)" (play it while the party rests at an altar),
  the Niflheim village, and NPC themes (Fateweaver, Thubacaine, Sorana, Briszt, Seraphyn, Vesryn, the Noctis duet for their last
  meeting). All made with Lyria (1.40.0). Halfway and secret bosses have themes in THEMES; multi-phase ones keep theirs in phase 2. Add a region's track there when he sends one.
- If his upload fails, his PC is linked: read the file from his Downloads folder instead.

## Enemy design conventions
- Every move set lives in `app/src/data/skillSets.ts` (regenerate it as JSON with a script; never run
  Prettier on it or on `audio.ts`). Region enemies are keyed "Region: Name (role)" so the GM's Boss
  abilities list groups them under one region tab (e.g. "Frozen North: Necrolyte").
- Row = { name, dice, range, target 's'|'a', text }. Rules/GM rows: dice "0", range 20, target 'a',
  text starts "GM rules." and gives HP, AC, size, speed and the d6 order.
- Texts say: attack roll or save (against 10 + its attack bonus), whether it can be parried or is dodge
  only, and what happens on a miss. Damage is dice ×10 on the table.
- Tiers (level 1–3 region): normal 120–300 HP, elite ~450, mini-boss 650–1,000, guardian ~1,100.
  Mini-bosses and guardians get a d6 move table + a GM rules row and rank 'u' (stay dead); normals and
  elites rank 'n' (come back after an altar rest).
- Stats presets: `app/src/data/bossStats.ts` → `REGION_STATS` (grouped in the Stats menu after Bosses).
- Every row needs an icon (`app/src/data/icons.ts`, SKILL_ICONS, slug → 'uuid.jpg') and a sound
  (`app/src/data/audio.ts`, ABILITY_SOUNDS, JSON-style lines). Slug = lowercase, non-alphanumerics → '_'
  ("Sandman's Toss" → sandman_s_toss). Check new names don't clash with hero abilities or existing slugs.
- `app/src/data/data.test.ts` counts the skill sets; update it.

## Checks and publishing
- In `app/`: `npx tsc -b`, `npx tsc -p tsconfig.e2e.json --noEmit`, `npm run lint`,
  `npm run test:coverage` (100% coverage required), `npm run build`, `npx playwright test` (~10 min;
  can skip for a pure icon/sound swap).
- Bump `APP_VERSION` in `app/src/config.ts` and add one line to README.md's version log.
- Publish once per region: build each enemy as he approves it, and push everything together only
  when he says he's done with the region (or says he's stepping away). Then run the browser tests
  normally (not in the background), wait for them to pass, and push before finishing the reply.
  Don't wait for the "Deploy to GitHub Pages" run. Unpushed work can be lost if the chat sits idle
  for a long time, so remind him to say "push" before leaving.

## Status (Dec 2026, version 1.64.2)
- 1.64.2 (Dec 9): attack scene backdrop darker (brightness .3) + wider solid portrait mask (his note: washed out); portraitImage now 720x960 <320 KB
  (old ones stay 420x560 until he re-imports); Center on selected disabled until a unit is picked. He confirmed phone swipe-scroll and sounds work.
- 1.64.0-1.64.1 (Dec 9): projector real-size view centres once then stays still (partyCentre; Center on party re-centres); tapped token pins
  its portrait with "Bigger" (full-screen PortraitZoom), fades after PEEK_MS 6 s; map zoom row (1-3x, per device 'mz', Center on me; zoomed =
  scroll box + tapOnRelease so a finger slide scrolls instead of moving). LIVE TEST (Dec 9, local build against his real table, GM + 4
  players + phone + projector via Playwright in /home/claude/livetest; he gave the table PIN and GM password in chat, never write them in
  files): fixed GM can roll initiative for any hero (absent player), lost HP taps (withPoke counts saves via db.writes; refresh skips a read
  that overlapped a save), "Start this phase" on the next sheet when the GM drops a boss to 0 by hand, View as player = players' table,
  Defier's Rules help text. Not testable here: real finger swipes, sound. Test heroes Lyra/Freya/Maelor/Torvald were left on his table.
- NAMES (Dec 9, his spelling): Thubacaine, Seraphyn, Vesryn; Odi'ram's son = VULCAN (named in the Muspelheim doc) ; male NPCs added Dec 9: Halcyon ELDER (Lycan druid mini, wolf pelt = the first villager he sent hunting), CAPTAIN BRANN's ghost (Bestiarum Hawk Knight; appears at Alithrax's mercy death), HROLF (Alfheim fountain guard unmasked = Thulean Warrior mini, a Niflheim northman) (docs, app labels, notes renamed; audio ids stay thubacane/seraphin/veserin). Seraphina (Spearhand hero) unchanged.
- REVIEW PROGRESS (Dec 8): he finished reading Svartalfheim ("it's great"), now on Vanaheim (loves the Niflheim vs Vanaheim contrast:
  open misery vs a smiling paradise in denial). French versions come after he approves them all.
  Dec 8: VANAHEIM REBUILT to 19 beats (his note: quarters felt like gate -> Sorana -> boss): each quarter = way in, secret + choice,
  gate. West: endless harvest, scarecrow field (Oren + his mother Marta the baker). North: the hunt (horns), trophy lodge (masks; empty
  peg = LIESEL, the elder's granddaughter, the flower girl). South: empty road (Kin never cross thresholds), Kin's den (Morax), duel gate.
  East: stone garden (Liesel's father, stone, holding her flowers), warren (tunnel peek at Kernunos), rootcaller gate. New sections:
  "Choices and what follows" (village, Sorana attacked = roots + lost truths, knights, Morax branches, Kernunos) and Briszt's reunion.
  Dec 8: JOTUNHEIM, MUSPELHEIM, GINNUNGAGAP, ALFHEIM brought to the same depth (beat numbers kept; added "Things to find", choices and a
  "Choices and what follows" section to each). Key new threads: Alithrax = sky-guard Captain Brann's dragon (mercy on the stair; horn-crown);
  Azuri's torn wings kept in the aviary (tell her = she burns them); Aldrich holds ODI'RAM'S YOUNGEST DAUGHTER's face ("Tell my father I
  didn't scream"); NK's helm = sisters or Briszt; Muspelheim: Odi'ram cracks 1 blade in 100, the Herald can be talked aside, Executioner =
  twin judges Seren and Saren, telling Odi'ram about his son mid-fight = son taken to the Immortal General's train; Ginnungagap: drafting
  hall, quiet room, feast table (Mother's chair), make Tiferet whole, Zarael's mask, Arch Watcher = Xibalba's nanny, answer to "Did Mother
  send you?"; Alfheim: murals table, Oweyn spared by silencing the crowd, lanterns (Gilbert, Alfred, Oren), Briszt's own RING in the Heir's
  hall (return it = he survives phase 3, his kind come back), words carried to Izat'al, kneeling to her = memories back but ancestor gone,
  checklist table of earlier choices. Then Niflheim got Elyssia's scene (maps that keep what people forget) + a choices
  section (Calden: kill/leave/feed/carry; feed the Exiled Castellan = twins fight together), Svartalfheim a choices section. STORY PDFs:
  covers made in Python (storypdf/covers.py in the scratchpad: procedural blurred region scene + Cinzel matte-gold title), docs exported
  with Claude_Docs export (pdf, letter); remake a region's PDF when its doc changes (export -> save.py -> decorate.py Region in out (faded portraits from bestiary/sm + npcsm, one per page, names matched on the page; parchment page background, the docs white fill boxes are removed so art sits UNDER the text: quarter-page bottom-corner art, or a big vignette in free space; text recoloured by font: sepia body, oxblood serif headings, ink-blue italics) -> cover merge). Dec 9 LUNETH (Kuton, golden scythe; Alfheim beat 7): Kaelenor's lieutenant who knelt, reaps souls into the Yokai's lanterns; bring Kaelenor = she frees a third of the lanterns, Yokai AC -2; Draconian Slayer numbers meanwhile. She was VALDRETH'S STUDENT (mirror: gold/lanterns vs black/ravens); epilogue: Valdreth finds her in the rose garden (3 endings: brought to Kaelenor = flies off with Valdreth carrying the guard's souls; not brought = "You were supposed to carry them home", left with an empty scythe; dead = Valdreth carries her). Portrait in npc/luneth.jpg. Dec 9 beasts in docs: ASH (Aethelric's hound, Niflheim), the Jackalope KIT (Vanaheim), Valdreth's RAVENS, CINDER (Vulcan's Coalgrin Imp), the LITTLE DRAFT (tiny Lidless Cherub, Ginnungagap -> Wren's step).
- ALFHEIM LOOSE ENDS (Dec 9, his OK, in the doc + PDF): Elyssia's last map pinned at the gate (drains; epilogue at the bell tower); Sir Bramwell
  = the hollow old man by the well (remind = he dies shielding a hero / end him / leave him = walks away in the epilogue); Gilbert's lantern asks
  "Is Hedda fed?"; Thubacaine's confession at the empty smithy (forgive = sharpened weapons + flasks refilled, teaches Vulcan / don't = hammer left
  on the anvil); epilogue "One more soul": Aethelric's soul joins the ancestors ("This one waited the longest"). He'll confirm 4 or 5 players
  (5 = one more ancestor in that scene). LAST WORDS (Svartalfheim spool, first reforge) and GOODBYES (Alfheim epilogue) written for all 11 ancestors
  (Dec 10, his OK; goodbyes end with a vague warning: they sense something coming, never name it). Alfheim now ENDS with the sky going dark:
  Bahamut (unnamed) asks "Who killed my daughter?" = hook for the sequel.
- NIFLHEIM TWISTS (Dec 9, in the doc + PDF): Gilbert's bread on the cart (daughter Hedda, 9); the inn's guest book (six riders, four
  names scratched out, one in a hero's own hand; pays off at the first reforge); Morwen's tax buys livestock to feed Calden (kill her
  before the Jailer = one villager lost per altar rest); altar 3 never went dark because Aethelric fed it every night. HEDDA (beat 2,
  no mini; portrait in npc/hedda.jpg, in the Niflheim bestiary NPCs). Story-PDF art strength now 0.5 corner / 0.83 vignette (his pick, ~20% up).
- ELYSSIA = ELFRIC'S DAUGHTER (Dec 9, his idea; written into the Niflheim doc + one Svartalfheim block): she maps his slipping memories;
  he was really jailed for HER forbidden maps of the Keep (took the blame); he asks the heroes to keep her home, she asks to come to the
  gate (take her = side path, skip a forest fight; keep her = she follows, found hurt at the Shattered Gate); Elfric dead = she charges for
  maps and blames them; feast = his arrow shield, she goes south; Svartalfheim: her torn map in a web, "Turned back", she's alive.
  NPC portraits: Elfric done (saved in /home/claude/bestiary/npc), Elyssia prompt given; next Fateweaver, Thubacaine, Briszt, Sorana, Morax,
  Seraphyn, Vesryn, Nyssara, Odi'ram's son, Morzael, Kaelenor, Valdreth; ALL 14 NPC portraits done (Dec 9, npc/ + npcsm/); bestiary books now end with an "Allies and NPCs" section on its own page (bestiary/npcs.py: who, at the table, in a fight; build.py adds it as full-width cards, portrait left, text right, never split across pages; under.py also drops a footer-only last page).
- BESTIARY PDFs (Dec 9, his ask: a D&D-style monster book to read while hosting): one per region, made in the scratchpad /home/claude/bestiary
  (data.json exported from CATALOG + SKILL_SETS + TACTICS by a throwaway vitest; build.py = HTML stat blocks (Cinzel + EB Garamond, 2 columns,
  rules box, moves with dice x10 and average, tactics); print.mjs = Playwright PDF; under.py = parchment under every page but the cover; covers
  from storypdf/covers.py with subtitle "BESTIARY"). Pictures: drop files named like the enemy into pics/ and rebuild. The shell can't reach
  cdn.creativeclaw.co or firebaseio.com (proxy), so pictures need his files or those domains allowed in his claude.ai Capabilities settings.
  Remake the PDFs when moves or stats change. Dec 9: he allowed cdn.creativeclaw.co and the firebaseio domain, so portraits come from the
  table's piclib (ask him for the table PIN; never write it here) and move icons from SKILL_ICONS; every enemy has a portrait except Azuri.
- 1.63.0 (Dec 9): EXHAUSTION lasts 1 round (EXHAUST_ROUNDS in logic/stamina.ts; same stamina costs; backup page too): free at the next round's
  start. PARTY OF 5 (his call: +25% enemy HP, or one more unit only if he has the minis): GM button "Party: 4 heroes / 5 heroes" (meta/p5 ->
  tables.p5); ui/usePartySize.ts (GM, live) applies logic/partySize.ts partyFixes: every enemy without p5 gets max/hp x1.25 + p5: 1 (switching
  back divides and clears p5), so new, copied and deployed enemies are scaled once. Extra units stay his call by minis on hand.
  MORGANA 3D (Dec 9): redone with arms down, the spine-whip coiled on her right arm with hooks in the skin (his idea); front/left/back/right via
  Gemini (the back view had to be fixed: Gemini mirrors it, flipping fixes sides but not elbows/hands); GLB fb01780c...; whip came out
  segmented, he'll fix it with putty. Each hero so far took 2 tries (160 credits); credits left 795. Next: Mystic Spearhand, then Magick
  Archer, then Fighter or Warrior (front line). He should update the players' rules.txt handout (exhaustion now 1 round).
- 1.62.0 (Dec 8): CONDITIONS automated (logic/conditions.ts): Sheet.cd = {slowed|poisoned|restrained|frightened|blinded|silenced|rotting|burning|
  staggered: rounds}; prone stays pr. Read from the move text: failClause (after "<STAT> save", cut at success/save =) on a failed save or failed
  rider save after a hit, hitClause ("On a hit ...") when the hit lands. "until they break free" = FREE (9, GM removes). startTurn ticks them (0 ->
  gone next round); slowed halves heroReach, restrained 0; poisoned/frightened/blinded = disadvantage on hero attacks; Rotting blocks flask and
  heal abilities; rot/burning 1d6x10 at round start (state/conditionTicks.ts). Map: condFx in mapSvg (SMIL: boot + purple arrow, green bubbles +
  skull, pulsing rot ring, chains, flames, 😨, 🔇, 💫, dark blind veil). GM: "Conditions" row on the status card (✕ to remove, select to add).
  Not yet: conditions on enemies, region stacks (Stormmarked, Embers, Drag, Fade, Calcify, Slumber, Gilded) stay GM-tracked. EXHAUSTION: see 1.63.0.
  SEQUEL (his idea, not this campaign): world "Andromeda"; Bahamut as Merlin-like final boss, Izat'al's dragon siblings as bosses (the Unchained
  Dynasty time dragon = eldest, foresaw it all); Bestiarum + Flesh of Gods minis.
- 1.61.0 (Dec 8, playtest: Frostbite Cleave one-shot Morgana, no save rolled): SAVES: saveOf(text) in logic/attack.ts reads "<STAT> save" from a
  skill's text (moveText) -> on 'half' | 'none' | 'effect'. No attack roll in the text = inf.sv: the hero rolls d20 + stat mod vs 10 + ab instead of
  the dodge prompt (half/no damage/effect-only on success, logged). Text with an attack roll = inf.rider: normal hit, then the save is rolled and
  logged for the effect only (GM applies). Every hero ability without heal/check now logs "X uses Y: <short text>". BLOOD MARK (logic/bloodMark.ts):
  casting sets store.marking, next map tap on an enemy within 6 marks it (sheet bm = enemy id, bmr = last round); applyDamage adds 1d4 x10 and heals
  her 20 on hits vs the marked, standing enemy, logged. Other effects of hero abilities are still GM-applied. Next: Morgana 3D (he sends views);
  he plays solo with Hexblade, Mystic Spearhand, Magick Archer, Fighter; a friend may make it 5 players.
- 1.60.0 (Dec 8, from his playtest): MONSTER TURNS: Enemy.used/mvd; on its own turn in combat a monster's tap-move is limited to
  enemyReach(e,g,combat) (speed+bon minus mvd; map highlight shrinks) and adds mvd; off its turn the GM still places freely. Each monster
  action on its own turn (light attack or skill) counts (countEnemyAction in attackActions, MONSTER_ACTIONS 2); after the 2nd: log + passTurn.
  freshTurn resets used/mvd when its turn starts (passTurn, beginCombat). Monster menu = Light attack + skills only (heavy/area/special/push
  removed; parity test filters them). Player End turn also in Quick actions; flask only on your own turn in combat; abicons load on every view.
  He said the 2.5D camera seems to do little (answered). Next he tests a boss phase change (Aethelric).
- 1.59.1 (Dec 8): attack scene backdrop = the shown battle map blurred (Scene backdrop prop, EffectsOptions.backdrop from Game's
  mapImages[mapId]); synthwave purple sky + gold grid floor removed, warm dark stage + drifting dust instead. He confirmed live sync feels
  instant. He asked about 3D animated attacks from the Tripo models: answered (possible but costly; not built).
- 1.59.0 (Dec 8): LIVE SYNC (his ask: 2-3 s delay between screens). db/live.ts: withPoke wraps the Db (Game.tsx setConn) so every
  put/patch/post/del then PUTs meta/tick {".sv":"timestamp"}; watchPokes follows meta/tick with EventSource (Firebase streaming) and
  startSync's live option refreshes at once (a poke mid-refresh queues one more run). The 3 s poll stays as the fallback (classic page
  writes don't stamp). Ask him at the next session whether it feels instant.
- 1.58.1 (Dec 8): Azuri's 7 icons made from his Gemini portrait (cdn .../767fea04-d00c-4e66-9aaf-d8f8fef9eb52.jpg); credits left 25. Sounds still reused.
- 1.58.0 (Dec 7): ALLY SWITCH: Enemy.al; EnemiesPanel button "Side: enemy/ally"; green token (mapSvg); pill "Ally"; players' tapMap on an
  ally returns null; autoTurn on an ally = notice only; soloStep skips ally turns (GM acts). AZURI set "Jotunheim: Azuri, the Wingless
  (sparring test)" (Sparring Rules, Grounded Lunge, Crescent Arc, Where Wings Were, Blue Fury, Is That All?, Ground Dancer; Fury-Fire
  stacks), preset 1,400 HP AC 17 2x2 +7 spd 8 rank u (in the Jotunheim Bosses list). Icons and sounds REUSE existing files (credits were
  109; he won't buy more): new art only if he asks. Story NPCs written into docs (Dec 7): KAELENOR (Alfheim beat 2, rose garden of her
  fallen elven guard; Alfheim was the elves' city; Izat'al let her remember as punishment; tells Wren "It was on the left"; ally vs the
  Immortal General at beat 9; epilogue), MORAX (Vanaheim beat 6, horned Halcyon villager sent hunting who refused the change, puts the
  Kin down gently, the Alpha was her husband; ally vs the Alpha; she's the one who says "I hated him"), MORZAEL (Ginnungagap beat 1,
  rift voyager from beyond this world, teaches anchors, never fights bosses; Bahamut hook "Izat'al isn't the first dragon to fall
  from the stars, only the youngest"; leaves by her own rift at beat 10). Their stats/moves are NOT built (docs say run Captain /
  Werewolf Kin Alpha numbers meanwhile). Kuton Sculpts has a winged figure coming that he may buy.
  Dec 8 NPCs (docs written): ELYSSIA = Niflheim cartographer (Elfric's neighbour; Kuton Elyssia mini); ELFRIC's mini = Kuton Draven
  painted old; VALDRETH (Kuton, no wings, ravens) = Valkyrie who came too late for the four souls (Thubacaine bound them first): seen in
  the collapsed cave after the first death, carries the ancestors away in Alfheim's epilogue; NYSSARA (Kuton, winged) = Odi'ram's fallen
  court lady pouring Azael's wine, sells secrets both ways (Muspelheim before beat 5; ally vs Azael if paid, else Azael is warned).
  DROPPED (sequel at most): Aurelia (also clashes with the Assassin's default name), Osvif, Morvayne, Thyra, Barbarian, Vashti (Luneth came back Dec 9).
  NPC SIZES (his rule, Dec 8): humans (Elfric/Draven, Elyssia) 1x1; every non-human NPC 2x2 (Noctis sisters, Kaelenor, Morax, Morzael,
  Nyssara, Valdreth...); Sorana 3x3. Werewolf Kin Alpha stays 2x2.
  Azuri icons: give him the Gemini prompt first; once he sends the portrait, make her 7 icons from it (84 credits of his 109).
- MINIS ON HAND (Dec 7, cap enemy counts per fight by these): Bestiarum multi-figure packs = that many different figures (Calden Keep:
  Phalanx x5, Accursed Servants x5, Hounds x3, Courtiers x3, Necrolytes x3). Loot Studios = one sculpt, he prints 2-3 copies. Archvillain
  (Gladeborn, Gravebound) and Rescale (Unchained Dynasty) = one figure per weapon pose. His bundles: Bestiarum (Calden Keep, Remade, Dark
  Denizens, Echoes of the Seraphim, Wilds parts 1-3, Knights of... Alithraxx); Archvillain Gladeborn (Kernunos) + Gravebound (Cadmus); Rescale
  Unchained Dynasty; Loot Studios Rise of the Draconians, Expedition to the Underworld, Curse of Torpor, Flames of Wrath, Web of Tyranny.
  Niflheim counts + path map: "Niflheim enemy counts and paths.txt" and "Niflheim minis at once.txt" (sent Dec 7). Other regions' counts
  wait for the Niflheim playtest. AZURI (Kuton Sculpts) = third Noctis sister, written into the Jotunheim doc (Dec 7): youngest, wings TORN OFF by Taranis when she tried to avenge their father (scars), curved
  blade, duelist/rebel; went up alone to kill Taranis and lost; hair burns cold blue-white fire = her rage (NOT rot, NOT green);
  Seraphyn = eldest, greatsword; Vesryn = sorceress, elbow thorns. Beat 10: Azuri's sparring test (0 HP -> 1 and out; she yields at
  half HP or 4 rounds; heroes win = compliment, she wins = "Seems you'll need me"). OPTIONAL, his call pending: sisters help vs Taranis
  (Seraphyn holds Shoryu's jaws in ph1, Vesryn blocks one cloud-dragon square in ph3, Azuri fights in ph2 if she won, ph2 +600 HP);
  needs an ALLY NPC switch in the app (not built: GM-controlled, players can't target). Azuri's test stats/moves not built yet.
  Kuton Sculpts Kaelenor (gold-armoured elf, greatsword, skulls and roses), Morax (ram-horned barbarian, fur, wrapped club/axe), Morzael (grey-skinned elf, star-bladed spear, cloak): ideas only, not placed (Dec 7).
- 1.57.0 (Dec 7): BESTIARY PICKER (data/enemyCatalog.ts: CATALOG per region = commons (rank n presets), bosses (rank u presets + that region's
  halfway and secret bosses), end (main boss; Izat'al = 4 picks, one per phase-2 outcome); catalogSheets builds every phase: preset stats,
  move set (regionSetKey fixes the preset/set spelling differences), theme if the table has it, phase clip (gvu), links nx + sw (fresh HP at 0)
  or pg gate (keeps HP: Kernunos 10 -> "Kernunos, Rooted", Izat'al 50 -> "Izat'al, the Monster"); Aethelric's cave fight = pg 75 + scene + slam clip;
  Tiferet = both halves; Gladehunters add their rider sheet. Selecting adds at once. Waiting phases are hidden from the Enemies list
  ("Show later phases (N)"). DEFAULT NAMES (gear.ts HERO_NAMES/defaultName): empty name = story name, shown under each vocation; Fighter
  Male (Torvald) / Female (Valeria) radio, female stores fem: true (ancestor Astrid); the GM's screen renames old "Nameless" heroes.
  Portrait peek: only a mouse leaving clears it (touch lift kept), a tap off the map hides it. Removed the per-sheet Icon/Portrait buttons
  (enemies and heroes); pictures come from Import pictures (Boss art and skill/ability icon buttons stay).
- 1.56.0 (Dec 7): WEAPON NAMES automatic (data/gear.ts weaponName): WEAPON_BASE per vocation at tier 1 (Sword and shield, Greatsword,
  Longbow, Staff, Twin daggers, Archistaff, Duospear, Magick bow, Censer, Broadsword and dagger, Bone whip-sword), ANCESTORS name from
  tier 2 (fighter Ulfgar, or Astrid if the hero is Valeria; the Hexblade has none); the GM's "Rename" box (wn) beats both. The sheet
  shows "Weapon: Mirelle · Broadsword and dagger". The take-over list ("Which character is yours?") is name + vocation + Lv buttons.
  1.55.1: Tiferet's sheets are "Tiferet, left half"/"right half" (one Tiferet.png; one turn, the second sheet is only an HP bar).
- 1.55.0 (Dec 6): PORTRAIT PEEK (his idea, so players enjoy the portraits): hovering a token (MapView onHover/onLeave) or tapping it
  shows its portrait top left (.peek, fixed, pointer-events none), local to that screen; seenOccupant (logic/table) keeps hidden
  monsters hidden from players. Game loads portraits/<id> only for tokens looked at (peekSeen -> usePictures). No portrait = nothing shown.
- 1.54.0 (Dec 6): SOLO MODE v1 (his ask: test-play alone, controlling a party of 4 like a JRPG). meta/solo -> tables.solo; GM button
  "Solo mode: on/off" on the Initiative card (before and during combat). In solo: GM's "Add hero" form on the Sheet view (newCharacter(cls,
  name,'gm'), id h<time36>; useful outside solo too), GM can Roll each hero and "Roll everyone" (rollMonsters rolls heroes too); every
  monster turn runs itself (passTurn/beginCombat -> soloNext -> 1.2 s -> soloStep = autoTurn then passTurn if the turn didn't move;
  stops with "Every hero is down" if no standing hero is in the order); the GM screen polls prompts and answers for any hero (12 s
  window, reactionWindow in logic/solo.ts); a monster's skill shows a bottom-left card with its move text (moveText finds the set holding
  all its moves) so he applies effects by hand. autoTurn never picks rules-only rows (dice 0). Hero turns: he acts from the map/sheets
  and presses Next turn. Wait for his playtest feedback before v2 (ideas: hero-turn focus, d6 tables for mini-bosses, smarter targets
  from tactics.ts, pause button).
- 1.53.1 (Dec 6): every multi-pose enemy's preset name is "Base, pose" (weapon/pose after a comma) so Import pictures can tell poses
  apart ("Immortal Vanguard axe.png"); "Base.png" still fills all poses. Bailiff/Warden/Reverend/Watchman/Gladehunter presets split per pose.
  He has "Enemy picture names.txt" (all 165 names, made from bossStats); remake it if names change.
- 1.53.0 (Dec 5): FULL REVIEW of app + all 7 story docs. App fixes: Morwen rules 1x1; Gladeguard knights = elites (600 HP, AC 16,
  Heartseed at 300 -> AC 14, carry the door keys W->North, N->South, S->East, E none; the quarter rots only with its Warden); Oakendryad
  levels W/N 4, S/E 5; Kernunos Rot Claw gives Rotting, phase 3 has 4 roots (AC 13, 150 HP, fire x2) that stop the drain; the Nameless
  King's lightning Stormmarks (Storm Breath, Thunder Lance, Reprisal, Cloud Dragon); Azael level 7-8; Odi'ram THE CHOICE at 5% (70 HP);
  Izat'al: Golden abilities deal her no damage (True/Crimson do), phase 3 at half the dragon's HP (2,000) with Briszt's scene, the Last
  Breath blade can be Odi'ram's gift when no Hexblade; Tether Dash 5 squares. Docs: Hexblade revives AT the altar (blade-warm, +1 Hunger);
  white crystal = Aethelric (legendary res.), blue = NK (AC); spared Arachne leaves a silk thread token, spared Odi'ram an ember token
  (Izat'al's Contract); Herald AC 18 folded/14 spread; NK phases swap when a sheet runs out (3rd = 900 HP); 2nd attunement at the start
  of Muspelheim. Xibalba's kit teaches anchoring (no Drag on her moves, left as is).
- 1.52.0: PICTURE LIBRARY. Import pictures saves each file to `piclib/<slug>/<kind>` (+ index `piclibx/<slug>` = {portrait|icon|art: 1})
  and applies it to matching sheets on the table; `ui/useAutoPictures.ts` (GM, live) gives any enemy/hero with no pv/iv/ba of that kind the
  best-named library picture (`libraryFills`, same name rules), so new enemies, copies and deployed encounters fill themselves. Own pictures
  are never replaced; re-import a file to change the library copy.
- 1.51.0: the void echoes are in REGION_TRACKS (keys echo1void..echo5void, echo1clear..echo5clear), shipped as files in app/public/echoes/
  (ThemeInfo.url + once: play once, no loop; the CDN can't be uploaded to from the shell). Women = ElevenLabs v4 stock voices: Izat'al Ellen
  (BIvP0GN1cAtSRTxNHnWS), Morwen Amelia, Zarael Nichalia, Xibalba Emma; Calden and Bramwell = his recordings (pitch-shifting him sounded
  like helium). Mixing scripts (numpy/ffmpeg) were in the scratchpad: void = gibberish bed of chopped reversed takes + reversed whispers +
  the real lines reversed with a reverse-reverb swell + low hum; clear = bell toll + lines in a stone-room reverb.
- 1.50.0 (scheduled Saturday build, Dec 5): "Import pictures" in the GM's Enemies panel (`logic/pictureImport.ts`, `ui/PictureImport.tsx`).
  Many files at once, matched by file name to every enemy and hero on the table: full name beats name-without-copy-number beats the
  part before the comma ("Morwen.png" fits "Morwen, the Shadow of Calden" and copies); heroes match their own name, then their class
  ("Assassin.png"). No suffix = portrait + token icon (centre square); "... portrait", "... icon"/"... token", "... art" = only that.
  Only sheets on the table get pictures (saved encounters keep their own; deploy after importing, or import again). The Dec 1 design talk
  was lost to the chat summary, so this design was reconstructed; adjust if he remembers it differently.
- 1.49.1: Aethelric 3x3 (all fights), Morwen 1x1; the Knight of the Gravid Moon stays 3x3. Full size list = "Mini Sizes.txt" (made from bossStats).
- All bosses done: 7 main, 9 halfway, 5 secret (Desidia, Iniha Yunvra, Cadmus, Aldrich, Tenjin).
- Frozen North enemies done: Revenant Phalanx, Revenant Courtier, Accursed Servant, Necrolyte,
  Revenant Hound; mini-bosses Morwen, the Shadow of Calden (stalker, two meetings) and the Knight of the
  Gravid Moon; Desidia's nightmares (Lullaby Gent, Priest of Slumber, Flickering Knight, Horror Summoner,
  Shackled Horror, Sleeping Deceit, Timekeeper Hag), her horrors (Bogeyman, Dream Eater, Nightmare
  Aberration) and guardian (Insomnia Beast). The Jailer stays the halfway boss.
- The Castellan twins (1.43.0, Calden's Keep "Castellan of the Shattered Gate" sculpt, 40 mm base -> 2x2, print 250%) replace the
  starved yeti. Twins sworn to Calden's outer gate: when it shattered one ran, the other stayed. The Exiled Castellan roams the forest
  (elite, 450 HP, AC 14, rank 'u', met around level 1; half a gate sigil on his body); the Castellan of the Shattered Gate holds the
  Keep's broken gate (mini-boss, 900 HP, AC 16; Brother's Blood: hunts whoever killed his twin; Last Watch at 450 HP). Shared moves:
  Rusted Cleave, Gatebreaker Charge, Iron Grasp (+ Shatter the Gate, Hold the Gate). He skipped the rest of the Revenant army.
- Climbing (1.44.0, `logic/climb.ts`): the old Mount button is now Climb, only on 3x3+ creatures. One roll: d20 + STR or DEX +
  proficiency vs 10 + its attack bonus. Success = on, no damage; a miss still gets on but takes 1d6 per 5 points missed (max 3d6;
  his rule for spikes, Nov 30). Holding on 40 St/round (existing), it attacks at disadvantage and can only hit riders with area
  attacks; heroes on top attack it with advantage. CLIMB_SPOTS names each creature's spot (or null = can't be climbed: Desidia,
  Aldrich, Tenjin, Knight of the Gravid Moon, Yesod, Tiferet, Zarael, Cadmus phase 1; the Nameless King only at 4x4 on Shōryū).
  Odi'ram: 1 Ember + 1d6 fire at the start of each turn on him (his call: he isn't meant to be climbed; GM applies it by hand).
- True Form (1.44.0, `logic/trueForm.ts`): at weapon tier 4 the hero's Golden abilities show as "(True)": no HP cost, same stamina,
  one die less (smallest die dropped; if that would fall to the normal damage, the die shrinks a size instead), "can harm Izat'al".
  Rending Combo, Tempest Lances, Sigil Volley and Twin Fang have written-out True texts. heroBoard(board, hero) applies it;
  boardIndex and keyByName know both names. Crimson (Hexblade) never changes.
- Decided Nov 30: killing Arachne only costs the extra memory details (the boon), never the memories themselves. Izat'al already has
  four phase-2 sheets (both spared, Arachne fell, Odi'ram fell, both fell). Izat'al's death clip: SCRAPPED (not enough
  credits, he won't buy more).
  Encounter counts and enemy numbers wait until the story is written. The projector square size stays 25 mm by default (he sets 50).
- DEFIER'S RULES (1.47.0; replaced the 1.46.0 Mörk Borg switch; still stored as tables.mb / meta/mbg; GM button "Combat rules:
  classic / Defier's Rules" on the Initiative card). His design (Nov 30, Expedition 33 / Souls feel: consistent, every reaction
  a choice): monsters never roll; the GM describes the move ("servant 1 lifts its hand to swat you"; telegraphs show areas) and
  each hero dodges, parries or takes it against 10 + its attack bonus. Dodge: one free a round, then 20, 30, 40... (dodgeBase,
  counter dgn resets each turn); it can still fail (half on a near miss). Parry (melee or shield only, as before): 15 alone, 25
  with a counter light attack (PARRY_BASE, PARRY_COUNTER_BASE; prompt button "Parry and counter"). Armour: hero AC soaks
  (AC - 10) x 5 of every monster hit (armourSoak). Heroes still roll to hit enemy AC; a near miss grazes: by 1-2 half damage,
  by 3-5 the stat bonus x10, 6+ or a natural 1 misses. Exhausted heroes draw enemies: a taunted enemy with one in reach rolls a
  d6, 1-3 ignores the taunt (mindless enemies never notice). The classic rules stay the default; he compares both at the
  playtest. If players love it, the full version would drop hero AC rolls and rewrite every enemy's "attack roll / on a miss"
  text (171 sets) for dodge/parry, and raise enemy HP ~1.5x if heroes always hit.
  1.49.0 (his friend's ideas, Dec 1): dodge is never free: 5, then 15, 25, 35... until the hero's next turn (dodgeBase = n + 0.5);
  parry flat 20, parry and counter 30 (PARRY_BASE 2, PARRY_COUNTER_BASE 3), so parry beats dodge from the 3rd reaction. BRACE (his
  friend's "défense") replaces "Take it": free, armour soaks BRACE_SOAK 10 more, the move's pushes/knock-downs don't apply (GM applies);
  any hit not dodged or parried is braced, exhausted heroes too (but the exhausted 3 light / 1 heavy knock-down still applies). The sheet
  shows "Armour N" next to AC under Defier's Rules. Worst case to watch at the playtest: hordes focusing one hero (stamina death spiral);
  fixes if needed: half regen after an ability turn, commons spread their attacks. Player rules handout (no spoilers) was given as rules.txt.
- 1.48.0: every enemy has a Copy button (same moves, stats, icon/portrait/boss art; full HP, off the map, name numbered "Servant 2").
  Region keys are Norse now: "Niflheim: ...", "Svartalfheim: ...", "Vanaheim: ...", "Jotunheim: ..." (Muspelheim, Ginnungagap,
  Alfheim already were); Stats groups and encounter folders too (old encounter folders read as the new names). Older notes below
  still say Frozen North / Caves of Ifstrid / The Wilds / The Sky: same regions. Yesod: the Lidless Cherub minis can be his 6 eyes,
  and he calls a Lidless Cherub when his 1st and 3rd eye break (no new move or icon, his call).
  Niflheim commons: he's printing them (5 plates); portraits/icons for physical minis wait until he builds encounters.
- Tactics (1.46.0, `app/src/data/tactics.ts`): one line per skill set (every set must have one; data.test checks), in the
  spirit of Keith Ammann (his friend recommended "How to Defend Your Lair" and "Making Enemies"; he won't read them): who it
  targets, terrain and allies, when it flees, surrenders or fights to the end. Shown under each phase in Boss abilities.
  Add a line for every new enemy.
- Table decisions (Nov 28): the game is built for exactly 4 players (balance every encounter for a party
  of 4); minis and the projected grid are 50 mm per square (not 75 mm); hit dice are already in.
- Done (1.32.0): the Thief is now the Assassin. Its class id stays "thief" in code and data (so saved
  heroes load as Assassin); only names changed. Pilfer became Garrote (level 1, 2 stamina, d20 + DEX check
  vs the target's AC; restrained + silenced, 1d6 + DEX at the start of its turns, STR/DEX save vs 10 + DEX at
  the end of its turns, max 3 rounds; size 3+ can't be garroted; dodge only). Old boards/heroes with
  `thief_pilfer` are read as `thief_garrote` (`RENAMED_KEYS` in `logic/board.ts`), and the GM's screen saves
  the fix (`upgradeSaved`). Use RENAMED_KEYS for any future ability rename.
- Balance pass DONE (1.45.0, party of 4). Model (scratchpad scripts): hero HP vs average enemy move per region, and hero
  damage vs enemy HP. Findings and changes: heroes dropped in ~2 hits by anything, so every class's base HP is x1.5
  (fighter 210, warrior 225, archer 165, mage 135, assassin 150, sorcerer 135, spearhand 180, magick archer 150, trickster 150,
  hexblade 180, duelist 165; growth stays +10% base/level). Now normals need 3-4.7 hits, elites ~3, mini-bosses/guardians 2.1-3.6.
  Assassin: Backstab no longer adds its own +2d6, Sneak Attack is +1d6 (+2d6 at 5, +3d6 at 9): level 1 burst 7d6 -> 4d6. Mage
  Firebolt 2d8 (was 2d10), Ember Burst 4d6 in a 3-square radius (was 6d6, 4). Cost -1: Piercing Shot (1), Tempest Lances (3),
  Guard Break (2). No surprise one-shots: Aethelric Frostbite Cleave 3d8, Shattering Wave 4d6; Kernunos Bursting Pods 4d8,
  Vomit of Decay 5d6 (only untelegraphed moves were above 75% of a hero's HP). Izat'al AC 21 (19 with the blue crystal; it was
  the 5e Tiamat block's 25/23). Saved boards with the old numbers update themselves (REBALANCED in logic/board.ts); existing
  heroes keep their old HP until the GM raises it. The backup page (classic/index.html) got the same class numbers; changed skill
  sets are listed in e2e/parity/kept.ts CHANGED. Izat'al's green crystal: magic immunity kept, reworded (no single-target
  spell ability until it's destroyed; he says it's mostly redundant since players should break the crystals). His old alpha
  heroes get deleted and remade, so no HP upgrade for saved heroes is needed.
- Story idea (Nov 28): Thubacaine, the enslaved master smith (Bestiarum Dark Denizens diorama, same pack as
  the Fateweaver), is an NPC held by Arachne. He studies the heroes' weapons, works on them in secret and
  says the truth will come "when the time is right". Each weapon tier (after Arachne, the Nameless King,
  Xibalba; beaten, not necessarily killed) is when a weapon gets its name and a piece of the hero's lost
  past returns: they don't know why they were imprisoned (lives before capture wiped; they still remember
  everything since). Inspired by Phantom Blade Zero.
- Story idea (Nov 29, for the story chat): the Golden heroes were once Aethelric's fellow defiers, his
  allies and friends. They all died fighting Izat'al; only he, the strongest, survived and was condemned to serve.
  That's why they remember nothing before their capture. In the opening cave, when Aethelric charges his golden wave
  and they feel the power burning inside them, it's their own souls waking up, with him as the catalyst. Each weapon
  reforge (Thubacaine) brings back more, and the weapons' names are the heroes' true names. The Hexblade is the
  exception: not one of the old allies, just someone who ended up with them (immune to the Wave). Open question for
  the story: how the dead allies came back (bound to the Golden power? kept by Izat'al?).
  The first-death speech ("Rise, if you would, for that is our curse", after Dark Souls 3's Lothric brothers) is
  spoken by Aethelric's own voice: his true soul reaches out to wake his old allies and guide them to the altar they lit.
- Story beats he wants fixed (Nov 30; build the story toward these):
  - Aethelric's death: he only says "So you came back after all," then dies (a hint, not the reveal).
  - Every weapon reforge unlocks a memory fragment. The first: the hero's name and a flashback of fighting beside Aethelric.
  - Sparing Arachne: she bargains for her life with information, plus a boon she hid from Izat'al herself (Izat'al
    doesn't know she has it); it unlocks the heroes' memories. (To settle: does killing her lock memories, or only cost extras?)
  - The Hexblade is the only hero who remembers life before the cart. She was jailed because they thought she had the
    blade but couldn't find it: it had fused into her body and hidden there, and it burst out of her when the cart was ambushed.
  - Vanaheim hints: "not everything is what it seems". Izat'al gave Kernunos overwhelming power to protect the forest in
    exchange for serving as her watchful guardian; he was once loved, then changed, and the forest mutated (jackalopes,
    werewolves...). Sorana the Eldritch appears 4 times, once per compass quarter (W, N, S, E), as if she knows where the
    party will be; she toys with them while giving information. At the end she says Izat'al has no allies, only pawns and
    tools, Kernunos is no different, and the more one uses the Golden power, the more it corrupts. (Who she is: open.)
  - The void stays mandatory: Odi'ram's arena rift pulls the party in (decided Nov 30).
  - TRUE FORM (idea, Nov 30): beating Xibalba gives weapon tier 4, the weapon's true form. Golden abilities can't touch
    Izat'al (her own power), so at tier 4 each Golden version becomes a True version: free of corruption, NO HP cost, keeps
    the higher stamina cost, damage about one die less than Golden (still above the normal version). Usable against
    Izat'al. The Hexblade's Crimson versions are her own and stay as they are. Build later: when a hero's weapon tier is 4,
    the sheet shows True versions in place of Golden ones.
  - Sorana the Eldritch once held the title "God of the Forest" and passed it to Kernunos, her best student; she is bitterly
    disappointed that he made a deal with Izat'al. That's why she watches and warns the party.
  - The Nameless King is the bastard son of the Sky Kingdom's king. Izat'al, in human form, seduced the king to bear the
    child; she and Aldrich brought ruin to the Sky Kingdom; the Noctis sisters are the last Sky people. Theme: wherever
    Izat'al goes, death and ruin follow. He was a prince who became king by overthrowing (or killing) his father. The Noctis
    sisters reveal that he is Izat'al's true son and tell the party his true name (name still open). If Kutan Sculpts releases
    a third Noctis, the three sisters could be like the three Fates.
- World plan (Nov 29): only two real settlements, the village by the prison in Niflheim and Izat'al's golden city in
  Alfheim. NPCs: Fateweaver and Thubacaine (Svartalfheim), Sorana the Eldritch giantess (Vanaheim), the Noctis
  sisters Seraphyn and Vesryn (Kutan Sculpts, winged horned giantesses) in Jotunheim, who reveal the Nameless
  King's past. Jotunheim stays sparse: Harpy Brood line (hatchlings, harpies, brood mother, elder blue brood
  mother), Alithrax, Aldrich's Congregation; more lore than fights. Rescale's Unchained Dynasty oni army
  (Immortals, boar-riding Vanguard, Oni Colossus, the Immortal General on a beast) is planned for Alfheim as
  Izat'al's soldiers, armed with weapons Odi'ram was forced to forge; the Immortal General fits as her right hand
  (Alfheim's halfway boss).
- Region names (Norse): Niflheim (Frozen North, Aethelric), Svartalfheim (Caves of Ifstrid, Arachne),
  Vanaheim (the Wilds, Kernunos), Jotunheim (Sky, Nameless King), Muspelheim (Odi'ram), Ginnungagap
  (the Void, Xibalba), Alfheim (Izat'al's golden city).
- Caves of Ifstrid enemies DONE: All-seeing Ooze, Mapinguari Demon, Arachnid Priestess, Arachne's Sentinel,
  Spiderwere, Cursed Drider, Arachnophobic Horror (mini-boss), Ghostweb Specter, Arthropod Myrmidon, Dark Elf
  Arachneborn, the Fleshsmith's Daughter (mini-boss); the Drow Queen's area: Cloaker, Basilisk (elites), the Drider
  Exile (guardian), Drow Warriors (female, male), Drow Priestess (elite), Drow Arachnomancer and Bulette
  (mini-bosses). The Giant Spider sculpt is kept only for the Drow Queen's phase 2 (never a regular enemy). Spider
  venom slows, and a failed save while already slowed paralyses (pale, milky venom; never vivid green).
- The Wilds (Vanaheim, level 4-6, keys "The Wilds: ...", Stats group "The Wilds (Kernunos, level 4-6)") DONE (1.35.0).
  Scale: normal 220-350 HP, elite ~450-600, mini-boss 1,000-1,100, guardian 1,400-1,600; +6 to hit; AC 13-17.
  Region rule ROTTING (Kernunos's vivid green rot, opposite of Arachne's venom): 1d6 at the start of each turn and no
  healing for 2 turns; rot on a Rotting hero becomes Blight (2d6 at once, disadvantage on CON saves); an ally's action
  scrapes it off, fire burns it off. Every Wilds rot move repeats this text in full.
  Each pose of a multi-pose Gladeborn sculpt is its own role/set; identical-weapon poses are one set (he said so).
  Done: Thornweave Dryads (claws, root orb, bow, blades; Heartwood Bond = +2 AC/heal near trees, the root orb plants
  saplings), Naelithir Gladeguard knights (elites, one per gate: West wall, East rootcaller, South duelist, North
  eldest; heartseed splinter), the Four Wardens = Oakendryad guardians (West Reaper, East Crusher, South Hurler, North
  Juggernaut; Heart in the Bloom: hit hard when the flower opens; when one dies its quarter rots; the grove opens when
  all four are dead), Miranil Gladehunters (centaur + rider elites, two HP pools), Wildpact Wyrdstriders (dancer, reaver,
  stag shield, shieldwarden; Wyrd Passing), Baby Cockatrice (one set) and Cockatrice (mini-boss; CALCIFY: -2 speed each,
  3 = stone for a turn, stone stops rot), Jackalope and Dire Jackalope (mini-boss; 2 burrow holes, spills Jackalopes;
  the sleeping kit-pile mini is only a burrow marker), Werewolf Kin and Werewolf Kin Alpha (mini-boss; Unfinished
  Change at 500 HP). These Bestiarum beasts (Wilds of Doaden) moved to the Wilds; Alithrax stays in the Sky.
  Gravebound (Cadmus's forgotten kingdom, secret area, same "The Wilds:" tab): Fleshgrafted Bailiffs (cleaver, poleaxe,
  flail, mace; elites; Grafted Flesh heals 30/turn unless burned), Fleshgrafted Wardens (sickle, great claws, sceptre,
  banner; elites; Many Hands = two d4 rolls a turn until a 150+ hit or fire), Gravebound Reverends (mitre, censer,
  iron mask, chalice; Last Rites raises a fallen Gravebound once; burn bodies), Gravebound Watchmen (notched sword,
  pike, sword and buckler, sword and axe; Still on Watch: may stand up once with 50 HP unless fire/crit). Note: two
  kinds of "Warden" exist (Oakendryad gate Wardens, Fleshgrafted Wardens); rename the latter to Courtiers if confusing.
- The Sky (Jotunheim, level 6-7, keys "The Sky: ...", Stats group "The Sky (Nameless King, level 6-7)") DONE (1.36.0).
  Scale: normal 280-420 HP, elite ~600-750, mini-boss 1,200-1,400, guardian 1,700-1,900; +7 to hit; AC 12-17.
  Portraits: cold slate rock, snow on the peaks, grey-blue storm clouds, golden-yellow lightning, pale ruined marble; thin
  air and wind. Harpy sculpts are bare-chested: ask Gemini for a thin skin-tone bodysuit (or very fine chainmail).
  Region rule STORMMARKED (the Nameless King's golden lightning): golden lightning has advantage on a marked hero (and
  disadvantage on their saves) for 2 turns; lightning on a marked hero = Thunderstruck (2d6 more, jumps to every hero within
  1 square); grounding (kneel on bare stone, half movement, or an ally's action) clears it. Spread out (opposite of Rotting).
  Every storm move repeats the text in full. ("Charged"/"Overcharge" are hero words: don't use them.)
  Harpy Brood: Harpy Margravine (mini-boss; Hatch or Smash: 4 eggs, off the nest when all gone), the Wailing Matron (the
  "Harpy Brood" sculpt, guardian; Stretched Neck: punish the neck after head moves), Brood Harpy (ONE set for all three poses:
  he said same enemy unless weapons differ; Aloft/Pin the Wing, Bone Toss once unless retrieved, Storm Bell), Harpy Hatchling
  (add; Feed Me calls the adults if ignored), Vilefang Basilisk (guardian of the Giants' Stair; Drinks the Storm: Hood Flare
  eats Stormmarked for Charges, Stormfang Breath 2d10 per Charge). Alithrax stays the halfway boss.
  Aldrich's area (the Congregation, same "The Sky:" tab): dark rotting roots up to a lavish golden palace hiding decay.
  Rule GILDED (gold that hides rot): half of each hit is hidden, comes due doubled at the end of their 2nd turn; an ally scrapes
  it off (action); fire does nothing. The cult are FALSE FRIENDS: Blessing of Gold (+50 temp HP, secret Gold Mark; Aldrich's
  Devour heals full damage from marked heroes) until the reveal (choir hall entered, a blessing refused, or a servant's gold
  scraped). Azerian Bishops (monstrance, tome; elites), Choirmasters (conductor, hymnal; mini-boss pair rooted to candle
  altars; Snuff the Candles or the other sings it back), Church Elders (staff and censer: incense cloud; candle and bowl: Catch
  the Gold/Pass the Bowl), Church Choristers (singer = Aldrich's 4 choir members, Hold the Note; sword guard, Guard the Choir).
  Aldrich's card points to the Choristers and Gold Marks.
- Muspelheim (Odi'ram's kingdom, level 7-8, keys "Muspelheim: ...", Stats group "Muspelheim (Odi'ram, level 7-8)") DONE (1.37.0).
  Scale: normal 340-500 HP, elite 640-900, mini-boss 1,450-1,650, guardian 2,000-2,200; +8 to hit; AC 13-18.
  Portraits: deep reds, ember orange, black obsidian and charcoal, glowing cracks, grey ash falling like snow; volcanic forges, lava
  rivers; sad grandeur (a god's home turned into Izat'al's armoury). Tenjin's area: red crystal shard, red thunder.
  Region rule EMBERS = Odi'ram's own rule, so the region teaches his fight: fire damage (parry chip included) = 1 Ember; 4 = burst
  (10% max HP, no save, back to 0); -1 at round end without fire damage, -1 more ending the round on obsidian or in water. The
  Ember-Eater ring works here too. Every fire move repeats the text in full. ("Ember Burst"/"Ember Warmth" are hero words.)
  Done: the Bright-Winged Herald (mini-boss, armoury gate; Spread or Folded: AC 18/14, melee hits on spread wings give Embers;
  Vigil Flame = small Primordial Slam), Slag Imp (Short Fuse 0-3, Detonate; bursts on death unless on obsidian/water; chains),
  Pyre Imp (Ride the Fire: Lava Breach between fire squares), Coalgrin Imp (Hot Potato: Live Coal, throw it back to stun),
  Bullman Overseer (elite; Bait the Charge: Lower the Horns then Bull Rush, stunned on walls/pillars; Drive the Slag whips Slag
  Imps; breaks Mephit pillars), Ashmaw Hound (Scent of Embers: hunts the hottest hero, bite on 3+ Embers bursts them, heals 100),
  Magma Mephit (High Perch on pumice pillars, 150 HP each), the Caldera Horror (guardian before Odi'ram's throne-forge; Break the
  Faces: Shoulder Face 250, Beast Arm 300; Drink the Embers), Ashfeather Seraph (elite; Winding Momentum, a beaten parry resets
  it), the Two-Throated Executioner (mini-boss; the Condemned = whoever last burst, Raise the Axe then Beheading Stroke; Stand In
  or 150 damage staggers), Many-Eyed Cherub (elite healer of the fallen court; Look Away from the Righteous Gaze). Herald,
  Seraphs and Cherub are Odi'ram's fallen angel court. Tenjin's secret area reuses these enemies (his call, Nov 29).
  All Muspelheim icons and sounds are in (1.37.1).
  Fire dragon (Archvillain welcome pack): scripted only, no move set; Odi'ram decapitates it as his fight starts (portrait
  prompt given Nov 29). The blacksmith is an NPC (he prompts Gemini himself). The winged hammer demons are dropped.
  Muspelheim is fully closed.
- Ginnungagap (the Void, Xibalba's region, level 8-9, keys "Ginnungagap: ...", Stats group "Ginnungagap (Xibalba, level 8-9)") DONE (1.38.0).
  Scale: normal 400-580 HP, elite 760-1,050, mini-boss 1,700-1,900, guardian 2,300-2,500; +9 to hit; AC 14-18.
  Portraits: endless black, deep violet and purple cracks, faint distant starlight, floating debris, pale wrong-looking flesh of failed creations.
  Minis: Bestiarum "Echoes of the Seraphim". Few enemies, deep lore, only two altars (suggested: after Tiferet and before Xibalba).
  Gauntlet: Yesod -> 2-3 rooms -> Tiferet -> 3-4 rooms -> Zarael -> 1-2 rooms -> Xibalba (the three Seraphim are the "void 1-3" bosses).
  Region rule VOID DRAG = Xibalba's gravity, so the region teaches her fight: a void move that hits (or a failed save vs one) = 1 Drag (max 3);
  each Drag -1 square speed and +1 square on every pull; 3 = Held Down (prone, speed 0, attacks vs them have advantage until end of their next
  turn, then 0). Anchor (half movement holding a pillar/chain/anchor stone) clears all Drag and stops pulls until their next turn; an ally's
  action = -1. Every void move repeats the text in full. ("Weighted" is a hero class rule: don't use it.)
  Done: Faceless Watchers (two sets: cleaver and shield, blades; FACELESS: only attack Heard heroes = moved 2+ squares incl. pulls, attacked
  it, or cast within 3; Listen when none; faces were cut away to make Yesod's eyes), Lidless Cherub (Yesod's eye drafts; Lidless Gaze makes
  one hero Seen = Heard by every Watcher; 100+ hit, crit or 200 HP = Split Open into the maw mini, AC 14, d4 maw moves), the Arch Watcher
  (guardian, last room before Xibalba, warden of her gate wearing his brothers' eyes as a crown; THE HELD EYE: Cast the Eye makes an Eye-Well
  that pulls 1 (2 below 1,200 HP); seize it, carry it (1 Drag a turn, can't anchor) and Feed Him His Eye = 300 + Held Down).
  Decided (1.48.0): the Lidless Cherub minis double as Yesod's 6 floating eyes, and he calls Cherubs. Void echo lines (audio) come later.
- Alfheim (Izat'al's golden city, level 9-10, keys "Alfheim: ...", Stats group "Alfheim (Izat'al, level 9-10)") DONE (1.39.0).
  Scale: normal 460-650 HP, elite 880-1,200, mini-boss 1,950-2,200, guardian 2,600-2,800; +10 to hit; AC 14-19. One of the two real settlements.
  Portraits: white marble and gleaming gold everywhere, warm golden light that feels too perfect, sickly gold glowing in the cracks; the soldiers'
  darker steel, lacquer and fur stand out against it. Citizens look peaceful, hollow-eyed, and don't remember yesterday.
  Region rule FADING = the Golden Wave draining souls, so the region teaches Izat'al's fight (WIS saves, lost reactions, Forgetting, Soul Tithe):
  a golden move that hits (or a failed WIS save vs one) = 1 Fade (max 3) and the enemy heals 50; each Fade -1 WIS saves; 3 = Hollowed (no reactions,
  forget one equipped ability until end of next turn, then 0). Wake: half movement + say aloud one memory since the capture (never the same twice a
  fight) = lose all Fade and immune until next turn; an ally calling their name (action) = -1. The Hexblade never gains Fade. Every golden move repeats
  the text in full. Elites/mini-bosses echo ONE earlier rule each (Rotting, Stormmarked, Embers, Void Drag), text in full.
  The Great Yokai stays the halfway boss (her right hand); the Immortal General became the GUARDIAN before her throne (Deathless: at 0 HP he drinks
  all heroes' Fade and stands with 100 HP per Fade, up to 3 times; wake before you kill him).
  Unchained Dynasty (Rescale; weapons forged by Odi'ram): Oni Colossus kanabo (elite; Smells the Faded, Thunder Studs = Storm echo) and rope (elite;
  Tether, Haul, Living Flail; Rope Lasso = Void echo), Immortal Vanguard boar riders (axe, spear and shield, bow; Momentum: 4+ straight squares =
  +1d10 and push; Hemmed In; Grab the Tusks), Immortal Shieldbearer (Shield Front 18/14, Locked Shields), Reaver (Overcommit AC 11), Archer (Volley
  Order: all shoot one marked hero; columns block), War Drummer (elite; War Drum buff, drum AC 13 200 HP), Captain (elite; Ranks Unbroken: fallen
  soldiers rise once with 150 unless a hero stands on/next to the body; Withered Edge = Rot echo). He prints only 1-2 poses per Immortal role.
  Draconians (Loot Studios Rise of the Draconians, her chosen by blood; they remember everything; GOLDEN DEATH: die = molten gold burst, DEX save or
  2d6 + 1 Fade, square becomes difficult): Slayer (elite; Trophy Hunter, Scorching Breath = Embers echo), Draconian General (mini-boss; the Heir's
  Tell: d4 in the open each turn = rot/storm/fire/void on his mace and gale), Spellblade (elite; Golden Ward reflects spells until a weapon hit;
  Gravity Hex = Void echo), Terror (mini-boss, beast pits; Feeds on Fear, waking ends fear; "not a dragon"), Stalker (elite; Wearing a Face among
  the citizens, tell = asks about yesterday; Into the Shade; Stormglass Dagger = Storm echo). Oweyn, the Dread Mountain (mini-boss, arena champion,
  a mortal who knelt willingly; Avalanche: Landslide stacks +1d6/+1 AC, a beaten parry or 100+ hit clears them; Crushing Weight = Void echo).
  Two "Generals" exist (Immortal, Draconian); rename the Draconian one to Warlord if confusing. Builder scripts live outside the repo (rebuild with
  JSON parse of skillSets.ts after "export const SKILL_SETS ... =").
- Cutscenes DONE (1.41.0): 19 phase-change clips in `app/src/data/cutscenes.ts` (PHASE_CLIPS), FLUX 3 Max 5 s silent 3:4, first frame =
  the outgoing phase portrait, last frame = the next one (~170 credits each; his before/after portraits come from Gemini). Every main boss
  phase change (Kernunos, Nameless King, Odi'ram, Xibalba, Izat'al have 3 phases = 2 clips), the 5 secret bosses, Azael and Zarael (the only
  halfway bosses with a phase 2). The GM picks one in a sheet's "Phase-change clip" list (sets gvu) and presses Play cinematic at the gate.
- Projector (1.42.0): he has a real projector on a boom stand over the table. In the GM's map tools a map can be marked
  "World map" or "Region map" (`ak` on the map; regions have a locked/unlocked switch, `ul`). The projector view (#table) has
  World map, Region map (only unlocked ones; a list when several) and Full screen buttons, faded in the top-left corner.
  The maps themselves (Wonderdraft) are still to make; upload them as normal maps, then mark them.
- Mini sizes (Nov 30, 1.42.1): 50 mm grid, so he scales each mini until its base fills its squares (target base = squares x 50 mm;
  scale % = target / current base). Wings and tails may overhang; attack ranges cover the reach. The app only has square sizes.
  Boss sizes: Arachne's spider form 4x4 (Loot Studios 75 mm version), Xibalba 4x4 (already printed at about 1/8), the Nameless
  King 4x4 on his storm dragon and a 3x3 giant on foot (custom 1/7-1/8 print from TanukiFigures' 1/6), Izat'al's dragon 4x4,
  Odi'ram 4x4 in all phases (Loot Studios Lord of Rage; only flames/armour change), Kernunos stays 3x3 (his Nimrithal mini has a
  100 mm base, printed at 150%: he's the wilds' protector, not a true god). His rule of thumb: commons 1x1; elites, mini-bosses,
  guardians and halfway bosses 2x2 or 3x3; main and secret bosses 3x3 or 4x4. Corrupted Idol and Zarael stay 3x3 (Zarael's mini has
  a 75 mm base; the Idol's base is about 6 human bases wide); Jailer, Triumvirate, Great Yokai 2x2; High Priestess 1x1; Tenjin 3x3, Azael 2x2 (both already printed). Lore: Izat'al can take a humanoid form and change her size at will; she seduced
  Jotunheim's giant king, so her son the Nameless King is a giant, and Xibalba (her clone/daughter) is gargantuan.
- Dec 1: he'll most likely play Defier's Rules; classic stays as the fallback.
- NIFLHEIM STORY LOCKED (Dec 1): Claude Doc "Niflheim: Story" (claude.ai/artifact/UWX7w2GKE9z9KpV58usaJq) is the GM script,
  read-aloud in quoted italics. Set CENTURIES after the betrayal (nobody knows how long; the Wave took the calendar). Six defiers:
  Aethelric, the heroes' four ancestors, and the Knight of the Gravid Moon (jealous, knelt to Izat'al). Morwen = Calden's spymaster and
  Izat'al's double agent (laid the trap; still "Aethelric's right hand" taxing the village). Calden traded his champions to keep his
  throne; Izat'al sealed him inside the Jailer (he remembers, lives on blood, tortures his people). THE HEROES ARE DESCENDANTS: each
  found an ancestor's weapon, the soul inside fought them for the body and wiped their memories; Golden abilities = the ancestor
  briefly taking over (hence the HP cost); weapon names = ancestor names; at the end the souls rest. Guards Alfred (dies at the cart)
  and Gilbert (killed in the cave, boulder if he died earlier). RULE: the Wave never undoes what a guardian's golden power destroyed (Gilbert stays dead, the cave stays collapsed); the heroes are the only exception. Elfric is in the cart; his inn hearth is
  altar 1. Ten beats, 3 altars (inn, inside the Shattered Gate, Aethelric's door), 2 bonfires (forest camp, Jailer's cells); level 2
  after the gate, 3 after the Jailer (Golden abilities wake). Memory sources: remnants (read aloud), rime memories (Niflheim),
  enemies on repeat; each later region keeps memory its own way (webs, tree rings/rot, storm, ash, void echoes, gold).
- SVARTALFHEIM STORY DRAFTED (Dec 1): Claude Doc "Svartalfheim: Story" (claude.ai/artifact/VNG9ZAomc9dZXV246AQFzM), 13 beats, 3 altars,
  3 bonfires, level 3 -> 4 after the pit. Memory = whisper-webs; table rule: the webs listen (anything said within 2 squares of a white web,
  Arachne hears; fire clears it). Fateweaver reads two threads per hero (Hexblade = a cut). Fleshsmith = grieving mother keeping her
  daughter's soul in stitched bodies with Arachne's soul-silk (mirror of the heroes); Triumvirate is her masterwork. Thubacaine chained
  by a silk cord until Arachne is spared or dies. Drow Queen secret area reveals Arachne's secret: a silver spool of the four defiers' last
  words (the boon). Spared: spool + info (Kernunos's deal, crystals) + she gives her own grey crystal. Killed: spool lost. First reforge
  (tier 2): ancestor name + flashback beside young Aethelric; with the spool, the ancestor's last words too. Ends with Sorana glimpsed.
  Hexblade revives at the altar like the others (blade-warm, +1 Hunger), decided Dec 1.
- HERO NAMES (Dec 1; hero / ancestor = weapon name, revealed at the first reforge): Fighter Torvald or Valeria / Ulfgar or Astrid;
  Warrior Darian / Roderick; Archer Hadrian / Theron; Magick Archer Freya / Brynhild; Mage Corvus / Oswin; Sorcerer Sigrid / Rowena;
  Assassin Aurelia / Nyxia; Trickster Maelor / Soren; Mystic Spearhand Seraphina / Elowen; Duelist Lyra / Mirelle; Hexblade Morgana
  (no ancestor).
- ALL REGION STORIES DRAFTED (Dec 1; same format as Niflheim, read-aloud in quoted italics; he reviews later):
  Vanaheim claude.ai/artifact/GjuNCxKE2PthSnFmUGK59Y (tree rings; four gates rot their quarters; Sorana W/N/S/E, last warning at East;
  Corrupted Idol = the last priestess; Cadmus's kingdom swallowed the night of the deal; Kernunos learns the betrayal in phase 2).
  Jotunheim claude.ai/artifact/BPwPPsVk3Zoud2yNyXYXad (storm-glass; Noctis sisters = the old king's daughters, NK's half-sisters:
  Seraphyn, Vesryn, both; NK's true name = blank, his to choose; speaking it costs him an action once a fight; city falls when he dies,
  the sisters carry the heroes down to Muspelheim). Muspelheim claude.ai/artifact/FYZ7dYx9twRR54wWbwny4W (ash-shapes; second reforge
  tier 3 at the start = descendant reveal; Azael = Izat'al's overseer; Odi'ram hid the blade in a sleeping bloodline; Tenjin's red shard
  = same sky-stuff as the blade; Odi'ram's gift blank; rift). Ginnungagap claude.ai/artifact/39t8a1CR8yfVg962SS9MsZ (level 9 on landing;
  Seraphim = failed heirs; 5 echo placements, lines his; tier 4 at Xibalba's death; third memory: the four's death, Aethelric "Come back
  for me", Thubacaine forged the weapons and bound the souls). Alfheim claude.ai/artifact/4stz3as5PRYuh9BF6qR3yv (gilded murals; clear
  echoes at the bell tower; Izat'al calls the ancestors by name; the blade drinks her; epilogue: memories return, ancestors say goodbye).
  Settled Dec 1: NK's true name is TARANIS. The Knight of the Gravid Moon is SIR BRAMWELL (crossed out on the Niflheim roster). Odi'ram's
  gift = the truth that only the blade can kill her; with no Hexblade player he gives the blade itself (kept in his forge; found there if
  he's killed), and whoever carries it isn't fed on (the ancestor's soul holds its hunger down). Void echoes drafted in the Ginnungagap doc
  (Yesod and Tiferet thrown away, Calden's betrayal, Bramwell's jealousy, Zarael, the ancestors' last words, Xibalba made and abandoned);
  audio still to make once he approves the lines.
- STORY ADDITIONS (Dec 5; written into the region docs): BAHAMUT (Loot Studios, "father of dragons") stays OUT of this campaign: sequel final
  boss, Izat'al was his daughter sent to conquer this world. BRISZT THE CARAVANEER (he is the caravan; face one end, legs the other; digs his own
  tunnels, can't fit through doors; senses magic): Arachne's hauler, met at Thubacaine's forge (Svartalfheim beat 6), works for the heroes once
  Arachne is spared/dead. Deal: heroes take a trophy from each boss/guardian; he tunnels up at the NEXT bonfire, takes it, points to one ring or
  amulet; keep it = he says nothing. Says he does it because bosses block his tunnels; fears Izat'al (goes quiet, legs twitch); trophies' payoff (Dec 5): he bursts into Izat'al's throne room at the dragon's half HP, throws the trophies at her and mocks her = phase 3 trigger; her first phase-3 attack targets him, a hero who stands in front saves him, else he dies ("Worth it."). Purpose was
  open. Never gives memories ("ask the Lady"). Absent in Jotunheim (waits at the stair) and Ginnungagap; back in Muspelheim (smith's quarters) and
  Alfheim (empty smithy). HALCYON GROVE = Vanaheim hub village (3rd settlement): Ba Sing Se + Strahd, must praise the Lord of the Wood, dissenters
  "sent hunting" become the Werewolf Kin; some old Cadmus castle servants; altar 1 is its shrine; 4 locked doors: elder opens West, West knight
  carries North key, North -> South, South -> East; return after each quarter (village worse each time); Sorana: path in, then end of N, S, E.
  ODI'RAM'S LAST CHILD = the chained smith in the forge-roads (Archvillain blacksmith mini), hid his fire; reunites with his father if spared.
  WREN (Alfheim beat 2): from the blade's bloodline, the Wave half-works on her, everyone thinks she's mad; guides the heroes; epilogue: sane.
- WAVE RULE (Dec 5): the Wave keeps only what is Izat'al's. Only the six guardians (crystal-leavers, under her contract) make kills that stay
  dead; the heroes' gold is their ancestors' borrowed souls, so their kills rewind; secret bosses never signed, so theirs rewind too. In-game
  answer (Thubacaine or Sorana): "The Wave keeps what belongs to her. Your gold doesn't." Written into the Niflheim doc's true past.
  Echo lines (Dec 5): he records them himself (whispered, one file per line); Claude adds reverb, reverses, pitch-shifts the women up and makes
  gibberish decoys from his own takes; a void version and a clear bell-tower version per echo. Echo 3's ancestors line became Morwen's
  "They ride at dawn, Your Radiance..." (last words stay on the spool). Confirmed players: Duelist and Trickster; two still undecided.
- Next (Dec 5): setup is done. He's reviewing the English stories; his friends are fine with an English app, but HE narrates in
  French, so once he approves the English stories, make French versions of the 7 story docs (the app stays English). Then: enemy
  counts for regions 2-7 after the Niflheim playtest, ancestors' last words and goodbyes (his), solo mode last.
