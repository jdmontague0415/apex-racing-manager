# Version 2.0

Run node career.mjs to simulate a single seeded investment plan with no grants of extra cash or research. It invests every ten game seconds and immediately takes available promotions. The six titles arrived around 41, 54, 66, 78, 90 and 101 minutes. It acquired GP-05, three constructors’ titles and a prestige reset. This is an automated example, not a target for casual play.

# Version 1.3

On the eight-circuit calendar the mixed plan won at 37m11s and secured a title at 67m29s. With staffing the first win came at 32m18s and title at 53m56s. Four-lap races take about 87 to 101 seconds at the start.

# Version 1.2

The mixed plan won at 41m44s and took a title at 58m47s. The staff plan attempts hires every 15 seconds before mixed upgrades. It won at 33m07s and took a title at 49m01s. These are single-seed comparisons, not guaranteed times.

# Version 1.1

With balanced medium tires the mixed strategy reached top five at 9m44s, podium at 18m21s, a win at 41m44s and a championship at 68m39s. Performance-only reached top five at 18m22s and podium at 27m. Business-only earned $529/s after 90 minutes without a top-five result.

## Previous version

# Economy observations

Run node balance.mjs for a seeded 90-minute comparison. Every five seconds the buyer tries one level of each eligible part, cheapest first. No automatic promotion. Times are simulated at 1×.

| Strategy | First top five | First podium | First win | First title | Final income/s |
| --- | --- | --- | --- | --- | --- |
| Performance | 23m 15s | 29m 24s | — | — | $19 |
| Business | — | — | — | — | $556 |
| Mixed | 14m 39s | 18m 20s | 35m 32s | 78m 14s | $1,008 |

The mixed path reached the intended milestone windows in this seed. Performance-only play is slower than intended, especially for the first top five. Check other purchase orders and more seeds before changing costs. Offline income is half the saved rate for up to eight real hours. The clock runs no races while hidden. Hardware levels use an exponential ceiling and geometric prices in src/data.ts. The next league increases the caps. Income, traffic and opponent formulas live in src/engine.ts.
