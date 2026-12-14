# Apex 2.0

Management expansion released as one update. Seven facilities, twelve research projects, five cars, six driver profiles, three commercial offers per active car, automatic driving in varied conditions, a second entry, team standings, achievements, trophy room and optional prestige. A Chrome test career purchased facilities, chassis and drivers, then entered two cars and verified sponsorships. Browser testing uses desktop Chrome at mobile and desktop widths. Physical iPhone validation remains pending.

# Version 1.3

Eight unique road circuits per season, automatic venue changes, race previews, circuit maps and results. Save schema 5 preserves existing races. Passed 17 simulation and persistence tests plus Chrome smoke tests across the development server, production preview and standalone HTML.

# Version 1.2

Management dashboard, six staff careers, payback estimates and unattended races. Schema 4 preserves earlier careers, resets manual strategy choices and initializes new staff positions.

# Version 1.1

Race strategy, tire wear and timed stops shipped. Save schema 3 migrates earlier saves. All 13 Node cases passed, including a mid-stop reload. Development, production and standalone Chrome smoke tests passed. Max-level cars won a seeded season in each of six leagues. Physical iPhone testing is pending.

# Local release report

1. Core. Fixed 25 Hz racing, interpolated canvas, grid, countdown, four laps, passive income, automated restart and device save. Verified lap and income tests.
2. Racing. Seeded pace changes, blocking, passing lines, drafting, classification and payouts. Traffic, determinism and stronger-car tests passed. Gaps are estimates from distance and leader speed. Classification freezes when the leader finishes.
3. Management. Fourteen upgrades, team editing, revenue and capped offline earnings. Pricing, purchase, migration, corruption fallback and duplicate reward tests passed.
4. Progression. Eight rounds, persistent rivals, six circuits and six leagues. Scoring, season completion and promotion passed. Fully upgraded cars won a seeded season in every league.
5. Polish. Responsive controls, optional synthesized sound/music, reduced motion, portable file, manifest, icons, service worker and Actions workflow. Chrome passed 375, 390, 430 and 1280 px checks on development, production and portable versions. Production passed offline reload plus export/reset/import. Tests ran on the integrated release. The ten shared test cases ran directly in Node because Vitest was unavailable offline. TypeScript and Vite production build passed. The Vitest wrapper and Actions workflow await a connected environment.
6. Future. Pit stops, strategic tire choices, weather, hiring and multi-car teams are deferred. Validate on real iOS and live Pages when publication is requested. No public deployment was made.
