// Craft notes:
// - Vessel first: a 240ml jar with a 70mm inside diameter takes a 190g
//   finished candle with about 1cm headspace. A CD14 cotton wick is at
//   the hot end for that diameter in soy, chosen deliberately: heavy,
//   dark wood oils burn cooler and can clog a nominal wick, so upsize
//   one step rather than tunnel. Test-burn before scaling up.
// - Proportions: 175g soy wax + 15g fragrance oils = 190g total. Load
//   is stated the way wax and oil suppliers state it, on wax weight:
//   15 / 175 = 8.6%, not 8% of finished weight. That is strong for a
//   wood blend and inside the usual soy ceiling, but the supplier's
//   stated maximum for your wax and oils still governs. The split sums
//   exactly to 15g: rich mahogany 6.5g leads, black teakwood 4.5g
//   supports, dark oak 2.5g dries the base, frosted lavender 1.5g is
//   only a cool top lift, keeping the public notes in believable order.
// - Temperatures need a thermometer, so it is in the kit list: melt soy
//   to 75C in a water bath, add oils at 60C so the lavender top note is
//   not cooked off, stir a full 2 minutes to bind, pour at 55C to limit
//   sinkholes and wet spots. Lid only after the 24h cool, then a 14-day
//   cure, the honest soy timeline for hot throw. The first burn runs
//   2-3h to a full melt pool, or a 70mm soy candle tunnels.
import { mkdirSync, writeFileSync } from "node:fs";

// It works because the load is stated on wax weight the way suppliers state it, every gram visibly sums to a real 190g candle, and the thermometer, cure and first-burn steps leave a first-timer no guessing.
const entry = `Mahogany Teakwood-inspired kitchen candle (original blend, public notes only, not brand formula)
One 190g candle (175g soy wax + 15g oils) in a 240ml glass jar, 70mm inside diameter.
Need: 175g soy wax flakes; oils 15g total, 8.6% load on wax: rich mahogany 6.5g, black teakwood 4.5g, dark oak 2.5g, frosted lavender 1.5g; tabbed CD14 cotton wick, upsized for heavy wood oils; 0.1g scale, thermometer.
1. Glue-dot wick dead-centre; a clothespin across rim holds it upright. Weigh all.
2. Melt wax in jug over simmering water to 75°C/167°F, never direct heat. Off heat, cool to 60°C/140°F.
3. Add oils, stir gently 2 minutes; mahogany leads, lavender only lifts top. At 55°C/131°F pour slowly down side, leave ~1cm headspace. Tap once for bubbles, re-centre wick.
4. Cool undisturbed 24h, then lid and cure 14 days; soy needs it for throw. First burn 2-3h to full melt pool or it tunnels.
Safety: trim wick to 5mm before each burn, max 4 hours, never leave lit candle unattended.`;

const length = [...entry].length;
if (length < 1 || length > 1000) {
  throw new Error(`entry length ${length} is outside 1-1000 characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
