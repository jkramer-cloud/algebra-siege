# Algebra Siege v1.6 — Phase 7: Realm Art & Visual Polish

Complete cumulative GitHub Pages release, Phases 1–7. Extract the ZIP and upload all contents to the `algebra-siege` repository root, preserving the `art/` directory. Deploy from `main` / root. No build step, external asset CDN, account or JavaScript dependencies. The existing local practice storage keys and PlayForge return link are unchanged.

## Phase 7

- 48 optimized WebP files: 16 individual atlas assets, 2 negative-resource variants, 18 illustrated tier variants, 3 route-aligned terrain backgrounds, 6 strategic contract compositions, one portrait, one hero illustration, and one PlayForge card. Artwork combines AI-generated originals with composited and procedural terrain; tier variants and contract banners reuse the same base assets. No third-party game artwork was copied.
- All six illustrated defense classes and six enemy designs appear in the actual canvas; enemies retain the original hit, movement, health, and speed logic. The original procedural renderer serves as a fallback if a canvas image cannot load.
- Mountain Pass, Ember Canyon, and Frostwatch Crossing retain their exact existing route and tower-site coordinates. The new backgrounds are constructed at 1600×840 using those coordinates and illustrated terrain clusters; they are not cinematic 3D environments.
- Red debt tokens retain signed text labels. Illustrated chests and pieces retain drag, selection, and cancellation behavior. Armory images and six strategic banners are integrated into the actual UI. Shots have enhanced glow/impact rings; no new skeletal walk animation or gameplay effects were added.
- `art/playforge-card.webp` is the separately reusable 1200×630 illustrated card. The promotional concept image is not a gameplay screenshot and is not included in this package; a portrait crop is used as decorative art. No PlayForge homepage changes have been made.

## Phase 7 verification

Node syntax check passed. In Chromium, loaded the repository HTML/CSS/JS directly with data-URI equivalents of the WebP assets and simulated localStorage because browser navigation to the test origin was blocked by administrator policy. All 28 canvas images decoded, all 16 fixed mission roots were verified, first mission was solved through normal operations and combat unlocked, three towers were built, first wave initiated with illustrated enemies, all three maps rendered, Academy started, a real mouse drag across the balancing board preserved equality, undo restored the state, and strategic mode rendered. No uncaught JS errors observed. This is a regression smoke test, not a new full combat simulation or all-stage mastery test. Real hosted asset loading, actual Chromebook performance, touch regression and classroom outcomes remain unverified. Original Phase 6 rules, limitations and evidence threshold remain unchanged.

---

## Historical Phase 6 documentation

# Algebra Siege v1.5 — Phase 6: War Academy

This is a complete cumulative GitHub Pages release (Phases 1–6). Upload all files in the ZIP to the root of `algebra-siege`, replacing older versions. No build tools, accounts, or external JavaScript dependencies required. Enable Pages from `main` / root. Keep `mastery.js` alongside `strategy.js` and `game.js`; they load in that order. Existing browser history uses the same storage key.

## Phase 6 — adaptive algebra training

- Optional War Academy, eight selectable skill tracks, with an automatic recommendation for the first unfinished track.
- Three training stages: resources, resources plus equation, equation only. Two distinct unassisted completed contracts at each stage advance the recommendation. Before completion, two consecutive supported completions lower the stage (minimum zero).
- Recent completed contracts are avoided where possible, with a bounded generation loop. Exact repeat credit is blocked per skill and stage while the relevant history remains available.
- Equal operations and isolation of the unknown remain required; no credit for guessing the value alone. Hints, moving to an easier view, invalid operations, or repeated/early answer checks mark a completion supported. A student can request help at any time, without losing combat access.
- Independent evidence is a local practice indicator, not a formal assessment, grade, or proof of unaided work outside the app. Undo and allowed algebra operations remain available.
- Field report includes skill, stage, supported vs unassisted vs repeat evidence, and CSV export. History remains browser-local, capped at the existing 300 completed entries. Clearing history resets training recommendations. Data does not sync across devices. Only completed training contracts are counted; abandoned problems do not advance or demote a track.
- Combat remains optional during academy practice. All sixteen original missions, three maps, six tower types, four waves, strategic contracts, and earlier mechanics remain available.
- Current scope remains positive integer solutions, integer arithmetic, and whole-resource division. Two symbolic completions are deliberately a small pilot threshold, not a validated mastery cutoff.

## Phase 6 QA

Chromium tests used the repository HTML/CSS/scripts loaded directly with simulated localStorage because navigation to a test origin was blocked by administrator policy. Passed all 16 existing fixed missions, 48 training completions covering all eight tracks and all three stages, combat unlocking, progression, supported-completion demotion, early answer and duplicate checks, visual support controls, report display, and restoring saved history into a fresh page. No uncaught JavaScript errors observed. Combat was not rebalanced or fully re-simulated in this phase; live GitHub Pages, real localStorage persistence, and school Chromebook use remain untested.

## Next — Phase 7: Realm Art & Visual Polish

Production-quality original fantasy WebP assets integrated into the actual battlefield, towers, enemies, algebra resources, strategic scenarios, title artwork and PlayForge card. Art not produced in Phase 6. Preserve paths, hit areas, resource readability and gameplay.

---

## Previous release documentation

# Algebra Siege v1.4 — Phase 5: Advanced Warfare

This is the complete cumulative release (Phases 1–4). No build tools or external assets are required.

## New in Phase 5

- Three playable maps: Mountain Pass, Ember Canyon, Frostwatch Crossing. Each has its own road geometry, building sites and terrain palette. Choose a map before building; restart the defense to change it afterward.
- Six towers: arrow, bombard, frost, storm spire (chain lightning), ballista (armor piercing) and flame trap (close-range splash). All six use prices derived from the solved x. Level 2 costs 75% of base price, rounded up; level 3 costs the base price. Selling returns 75% of investment, rounded down.
- Six enemy types: raider, runner, iron guard, shieldbearer, healing shaman and siege titan. Shields resist arrows and ballistae, armor resists arrows, healing affects nearby allies, and the boss resists slowing effects.
- Four waves, including a final boss, enemy forecast, enemy field guide, selectable targeting (front, strongest, fastest, nearest), pause and 2× speed. Tower construction and upgrades are between waves only; targeting may change during waves.
- Field report and CSV include battlefield and completed waves. Existing records remain readable. No student accounts or server data.
- All sixteen algebra missions and the previous manipulative/strategy systems are retained.

### Phase 5 validation

Chromium with embedded local files and mock browser storage: 16 fixed + 1,600 generated contracts validated; map selection, construction, targeting, pause, speed and retry tested. Simulated actual combat engine at 0.05 s steps across 3 maps × 4 fixed contracts × 3 difficulties using one mixed tower strategy: Scout 12/12, Commander 12/12, Siege Master 10/12 victories. Two Siege Master losses occurred in Ember Canyon; that difficulty needs further playtesting. No uncaught JS errors in this test. Live GitHub Pages and Chromebook performance are not yet tested. The renderer is still procedural placeholder art; Phase 7 will replace it.

## Remaining roadmap

**Phase 6 — Algebra mastery:** optional fading scaffolds, independent solving, skill-based practice and meaningful transfer checks, without making strategic play contingent on speed.

**Phase 7 — Realm Art & Visual Polish:** create original cohesive fantasy game imagery, integrate it in the actual game, and verify visually in Chromium. Planned assets: cinematic title/key art and PlayForge tile, 3 top-down battlefield WebP background plates aligned to the real route and build-site coordinates, 6 tower sprite families (including visible upgrades), 6 enemy sprite families (including titan), tower/coin/debt/chest tokens and resource backgrounds, mission scene artwork, and combat effects. Keep clear gameplay overlays and keyboard accessibility. Use compressed WebP for opaque and alpha images as appropriate, local relative paths, cached backgrounds, a modest total size, and on-demand decoding. The images must appear in gameplay, not simply in a concept gallery. Test visual alignment and runtime on typical school Chromebook sizes. No art assets have been generated in Phase 5.

## New in Phase 4

Choose **Play strategic contracts** or campaign missions 11–16. These are visual, equation-hidden negotiation and allocation puzzles: Merchant Exchange (fair trade), Mountain Toll (budget), Broken Supply Line (debt), Rival Quartermasters (reversed comparison), Relief Expedition (equal shares), and Winter Treaty (mixed reasoning). Each contract has a fixed campaign problem and a generated practice variant.

- Increase or decrease the common gold allocation for all identical units. Inspect the visual offers, send a proposal, and compare totals. A proposal with unequal totals does not unlock combat. The hint explains how a one-gold change affects the difference, with direction based on the last submitted proposal. No time limit or penalty.
- When the offers are equal, the original equation and solution appear. Deploy defenses directly or optionally replay the problem with the original drag-and-drop balancing board before deployment. Direct strategic success is recorded as `strategy` rather than a demonstrated sequence of symbolic transformations. The original equation board remains mandatory for missions 1–10.
- The field report and CSV add proposal count, strategic hints and whether the balancing board was used; these are recorded when the student deploys, alongside the existing history fields. Unfinished contracts are not recorded. Previous records remain readable.
- All 16 contracts use positive whole-number solutions. The new mode is a proposal-based simulation, not six distinct combat games. Combat uses the existing single battlefield. No new accounts or network dependencies. Upload **all six files**, including the new `strategy.js`.
- Validation: Chromium with inlined copies of the HTML, CSS and both scripts, and simulated local storage (localhost navigation was blocked by the test environment). All 16 fixed contracts solved, 1,600 generated contracts checked for integer solutions and equality, six strategic contracts unlocked combat, optional board replay and report verified. Full new wave balancing, actual Chromebook deployment, and real browser persistence are not verified by this test.

## New in Phase 3

- Three convoy missions teach the distributive property, including variables on both sides and negative constants. Open one supply chest at a time or open all. Opening changes representation, not value. In equation-only view, use Expand parentheses. All chests must be opened before transferring resources or applying an operation.
- The Quartermaster workshop is available in visual modes of every mission after unpacking. Choose 2–6 groups per side, then drag a pool resource to a group, or select it and click a group. Deal buttons distribute one resource to every group. Click allocated stacks to return one item. Verify groups & divide requires every resource to be allocated and each group within a garrison to match. The garrison display above is a reference, not additional resources. Negative pieces retain their sign. Close or reset the workshop without changing the equation.
- Undo restores unopened chest contents or reverses a completed division. The field report adds net chests opened and visual divisions, alongside the original counters. Older saved records remain compatible.
- The original operation dropdown still supports direct integer-preserving division, including in equation-only mode. The visual workshop is optional practice, not a mandatory gate.

## Retained Phase 2 features

Upload all files from this ZIP to the existing `algebra-siege` GitHub repository root, replacing matching files. Keep GitHub Pages on `main` / root. No PlayForge change is needed if the game link already exists.

## Transfer board

- Drag one tower or gold coin across the equals border using a mouse, trackpad, or touch. Select a tile and use Transfer to West/East for keyboard-accessible or bulk transfers. All matching selects the total number of that signed term, including pieces represented by a count label.
- Each transfer applies an equal inverse operation to both sides. The proof panel explains the source cancellation, destination sign, and destination zero pairs. With equation view on, the before/after equations are shown.
- Click a tile to select it, then use Cancel on both sides for the original equal-operation shortcut. The original operation dropdown is still available. Flip both signs multiplies both sides by -1, useful if a student creates a negative unknown coefficient.
- Invalid drops do not change the equation. Undo restores the previous resource state, proof, and net transfer counters. Steps still counts successful operations attempted, including undone ones. Destination pairs cancelled counts zero pairs on the receiving side, not the originating side.
- New report fields are backward compatible with existing locally stored history. Prior entries have blank transfer fields.
- All original missions, combat, local reports and optional learning resources are retained. Grouping and distribution are now available in Phase 3.

# Algebra Siege — The Equation Wars

**Version 1.3 | Standalone PlayForge classroom pilot**

A resource-balancing strategy game for middle-school students. Equal shipments contain unknown-price tower crates and known amounts of gold. Cancel resources on both sides, isolate one crate, then use its price to buy and upgrade defenses. This is original game content, not an official Khan Academy, Bloons TD or Orcs Must Die product.

## Publish on GitHub Pages

- Repository name: `algebra-siege`
- Description: `A resource-balancing algebra strategy game and tower defense adventure for middle-school students.`
- Visibility: Public (assuming your normal GitHub Pages workflow).
- Extract the ZIP. Upload its contents directly to the root of the new repository, not inside an extra folder. `index.html`, `style.css`, `game.js`, `strategy.js`, `README.md`, and `.nojekyll` should sit together.
- Commit to `main`. In **Settings → Pages**, choose **Deploy from a branch**, `main`, `/ (root)`, and save.
- Expected public URL (for owner `jkramer-cloud`): https://jkramer-cloud.github.io/algebra-siege/
- Share the published URL with the student, not the local HTML file. The package includes a Back to PlayForge link to https://jkramer-cloud.github.io/; there is no change to the PlayForge home page in this package.

The game runs entirely in the browser. No build step, dependencies, account or server database are required. District web filtering can still affect GitHub Pages or optional external lessons.

## How to play

Start with the visual resources; question-mark crates all have the same value. Drag a tower or coin across the border, or select it and choose a transfer or equal operation. Use the operation selector to act on multiple resources at once. Red resources represent negative terms. Use the Intel button for help, and Undo to reverse a move. The view switch cycles between resources only, resources with the corresponding equation, and equation only. There is no algebra timer. After isolating one crate, enter its value to verify the contract.

Your unknown crate price determines both the initial defense budget (`24 + 4x`) and tower costs (`x + 3`, `2x + 2`, `x + 2`). Select a site and build an arrow tower, bombard or frost rune. Launch three enemy waves; upgrade, sell and rearrange between waves. Choose Scout, Commander or Siege Master before the first wave. Combat defeats can be retried without repeating the solved equation. Select any mission directly or generate a new problem of the same type.

## Ten missions

| Mission | Skill | First contract |
|---|---|---|
| The Missing Shipment | One-step addition | x + 5 = 12 |
| The Quartermaster | Division / equal grouping | 3x = 18 |
| The Toll Bridge | Two-step equations | 3x + 4 = 19 |
| Twin Fortresses | Variables on both sides | 3x + 4 = x + 12 |
| The Debt of Iron | Negative constants | 4x − 6 = 2x + 8 |
| The Reversed Front | Variables on either side | 2x + 15 = 5x |
| The Siege Council | Mixed review | 5x − 3 = 2x + 15 |
| The Supply Convoy | Distributive property | 3(x + 2) = 21 |
| The Twin Convoys | Distribution and variables on both sides | 2(x + 3) = x + 11 |
| The Frostbound Arsenal | Distribution with debt | 3(x − 1) = 2(x + 2) + 1 |

## Teacher pilot: suggested first session

1. Let the student attempt the first mission in resource-only mode without teaching him the operation sequence. Ask him to explain why both sides must change equally.
2. Try Twin Fortresses. Observe whether he can cancel equal crates and divide the remaining resources.
3. Reveal the equation alongside the same scenario; ask him to explain which numbers correspond to which resources. Later switch to equation-only mode for a new example.
4. Let him choose the combat challenge. Observe his placement decisions and how he uses the price to allocate his budget.
5. Ask him to solve a parallel equation on paper without game aids (e.g. `4x + 3 = 2x + 13`, answer 5). The game is intended to support transfer, not to establish that a student has mastered algebra.

Field report records completed supply contracts, steps (including undone moves), hints, rejected operations/wrong confirmations, elapsed time, view at verification, difficulty and latest battle result. It is stored locally when browser storage is available; it is not a full session history or diagnostic assessment. Export CSV manually. Never put student names into a public repository. On a shared Chromebook, clear history before a different student uses the same profile.

Optional external support: [Khan Academy — Solving equations with one unknown](https://www.khanacademy.org/math/cc-eighth-grade-math/cc-8th-solving-equations). This is a link, not an integration; no Khan Academy content is reproduced and no accounts are required for the game itself.

## Scope and validation

The current build deliberately limits problems to unique positive integer solutions and integer-preserving division; it teaches distribution with positive and negative constants, but does not yet teach fractions, negative solutions, identities or contradictions. The combat model uses one original procedural battlefield with three difficulty settings and three tower types. It is a pilot rather than a finished commercial tower defense game. Algebra is integrated through the supply system, but combat itself does not continually require equations.

Phase 1 validation (historical): JavaScript syntax check; Chromium rendered the HTML, CSS and JS using in-memory injection because this environment blocks direct local file/localhost navigation. Tested all seven fixed problems and 700 generated examples with hints, verifying solution invariance and isolation; tested clicking tokens, undo, view switching, invalid division and wrong answers, unlocking combat, all seven Scout battles (three waves each), report rendering and simulated storage writes. Actual hosted deployment, school Chromebooks, persistent browser storage, and classroom learning outcomes remain to be checked. Higher combat settings are experimental and have not been fully balanced.

Phase 3 validation: Node syntax check and Chromium in-memory tests of 1,000 generated contracts (integer roots and conserved packed/loose values), all ten fixed contracts through combat initiation, single/all chest opening, undo, equation-only expansion, negative group allocations, invalid incomplete and unequal groups, mouse dragging, click placement, returns, reset, dealing, verified division and Phase 2 transfer regression. No uncaught page errors were observed. Localhost navigation was blocked by the test environment, so HTML/CSS/JS were loaded in-memory. Phase 3 combat was initiated, not played through all waves; actual school devices and hosted deployment are unverified.
