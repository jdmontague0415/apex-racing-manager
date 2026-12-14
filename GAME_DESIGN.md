# Management expansion · v2.0

HQ is the permanent management hub. Each of seven buildings has five levels. Research is purchased immediately with RP earned from races, achievements, the engineering office and technical staff. Three parallel paths meet at each of four chassis unlocks. Previously earned parts carry forward.

Drivers cost a one-time fee and join next season. They remain signed until replaced. XP follows each driver. Car 2 requires GP-02, workshop 2 and $30,000. It replaces a rival at the season boundary. Once entered, the ten cars race as five two-car constructors. Either driver can win promotion. Top constructor earns $2,000 times the league prize factor. Sponsors last eight finishes per car. RP accrues during active simulation only. The idle award is cash only.

Weather and lighting are selected by round. Rain reduces grip and wet specialists recover some of it. Team colors, stripes and chassis affect the live sprites. The museum keeps new cups by league. Old titles remain in aggregate because older saves contain no per-league records. Prestige is manual after a v2 World title. Each reset adds 25 percentage points to passive income.

The local v2 slot is initialized once from the older career. Old tabs do not overwrite it. Export JSON before resetting or moving between devices.

# Racing model

The engine owns a serializable Game value. Its step accepts no UI objects or wall clock. Race distance in meters determines both order and rendering. Each circuit samples a closed spline into 1,024 evenly spaced locations. Direction changes determine speed limits and passing difficulty. Cars look ahead, brake, accelerate, draft and check for nearby vehicles before changing lateral offset. The renderer draws the scenery once per track and rotates cars along the interpolated path.

Every league has an eight-round Grand Prix calendar. Each road course appears once per full season, alternating high-speed and technical venues. The order changes by season and league. Legacy saves keep completed rounds and the active race, then visit unused circuits. Red Rock remains available for legacy races only. Race points follow 25/18/15/12/10/8/6/4/2/1. Ties favor lower grid index. First in points earns a title and eligibility. Promotion starts a fresh season. The last 100 finishes and previous final standings remain available.

The save adapter in src/save.ts handles serialization, validation, migrations, offline credit and backups. New storage implementations can supply StoragePort. For async cloud saves, queue snapshots outside the simulation, associate the slot with a user account and resolve conflicts before replacing state. A leaderboard can consume finish events separately. Local saves are editable and would need independent verification for competitive play.

## Version 1.2 management

Races run unattended. The crew starts on medium tires, adjusts pace based on grip, and handles emergency stops automatically. The dashboard offers quick upgrades, car development, staff and income. Six permanent roles each have five levels. Technical hires require car levels, commercial hires require business levels. The bonuses stack with hardware or business investments and carry into later leagues. Income previews use current attendance and current fan count. Payback uses game seconds at the current incremental rate.

## Historical version 1.1 race strategy (superseded)

Conserve, Balanced and Attack change pace, passing odds, mechanical risk and wear immediately. Soft, Medium and Hard tires lose 32%, 18% and 10.5% per lap at balanced pace. Grip drops sharply below 33% condition. Tires reset each race. Choose on the grid for an immediate change or during a race to set the next stop and following grid. Book a stop before the final lap. At the line the car moves off track for 2.2 simulated seconds, waits for a free lane and rejoins at 35 m/s. This is a simplified service stop. Rivals run balanced medium tires without stops.
