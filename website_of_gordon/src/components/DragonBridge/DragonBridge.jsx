import './DragonBridge.css';

// Traced from the alpha of City.png (1920×330).
const DRAGON_LEDS =
  'M518 217 L520 198 L522 193 L524 192 L528 192 L542 199 L550 201 L564 201 L566 202 L572 202 L588 206 L594 209 L596 209 L614 220 L626 232 L632 241 L642 232 L648 228 L666 219 L668 219 L674 216 L696 210 L700 210 L708 208 L714 208 L716 207 L728 207 L730 206 L762 207 L764 208 L770 208 L782 211 L786 211 L812 219 L828 227 L830 229 L834 231 L836 231 L842 216 L850 201 L860 187 L876 171 L892 160 L902 155 L904 155 L910 152 L926 148 L932 148 L934 147 L948 147 L950 148 L956 148 L970 151 L974 153 L976 153 L998 164 L1006 170 L1018 181 L1028 193 L1034 202 L1044 222 L1048 234 L1052 231 L1074 220 L1076 220 L1082 217 L1106 211 L1118 210 L1120 209 L1130 209 L1132 208 L1156 208 L1158 209 L1176 210 L1204 216 L1216 221 L1218 221 L1234 229 L1246 238 L1248 237 L1253 231 L1260 225 L1267 220 L1286 210 L1296 207 L1301 204 L1301 200 L1296 197 L1285 194 L1279 191 L1278 190 L1282 187 L1287 188 L1298 189 L1306 187 L1312 184 L1322 181 L1331 181 L1338 183 L1341 185 L1355 186 L1361 183 L1369 180 L1377 178 L1382 183 L1386 189 L1386 191';
const DECK_LEDS = 'M486 264 L614 264 M658 264 L820 264 M858 264 L1026 264 M1064 264 L1224 264 M1266 264 L1432 264';

const WATERLINE = 330;
// Relative streak length per bulb; 0 skips a bulb, so streaks bunch into clusters.
const STREAK_LENGTHS = [1, 0.7, 0.9, 0, 0, 0, 0, 0.6, 0.85, 0.5, 0.75, 0, 0, 0, 0];

// Points every `spacing` units along a traced "M x y L x y ..." path.
function pointsAlong(path, spacing) {
  const points = [];
  for (const segment of path.split('M').filter(Boolean)) {
    const corners = segment.split('L').map((pair) => pair.trim().split(' ').map(Number));
    let distanceToNext = 0;
    for (let i = 1; i < corners.length; i++) {
      const [x0, y0] = corners[i - 1];
      const [x1, y1] = corners[i];
      const edgeLength = Math.hypot(x1 - x0, y1 - y0);
      let distance = distanceToNext;
      while (distance < edgeLength) {
        const t = distance / edgeLength;
        points.push([x0 + (x1 - x0) * t, y0 + (y1 - y0) * t]);
        distance += spacing;
      }
      distanceToNext = distance - edgeLength;
    }
  }
  return points;
}

// A vertical streak in the water under each light; higher lights throw longer streaks.
function waterStreaks(path, spacing, patternOffset = 0) {
  const streaks = [];
  pointsAlong(path, spacing).forEach(([x, y], index) => {
    const share = STREAK_LENGTHS[(index + patternOffset) % STREAK_LENGTHS.length];
    if (share === 0) return;
    const heightAboveWater = WATERLINE - y;
    const top = 6 + heightAboveWater * 0.15;
    const length = (20 + heightAboveWater * 0.7) * share;
    streaks.push(`M${x.toFixed(1)} ${top.toFixed(1)} L${x.toFixed(1)} ${(top + length).toFixed(1)}`);
  });
  return streaks.join(' ');
}

const DRAGON_STREAKS = waterStreaks(DRAGON_LEDS, 13);
// Offset so the blue clusters fall between the gold ones.
const DECK_STREAKS = waterStreaks(DECK_LEDS, 13, 4);

function Flame() {
  return (
    <svg className="dragon-fire__flame" viewBox="0 0 120 80">
      <path
        className="dragon-fire__outer"
        d="M4 56 C14 50 26 44 40 40 C54 36 66 30 78 20 C84 15 88 9 90 2 C94 10 94 18 90 24 C98 20 106 20 116 14 C110 26 98 36 84 42 C96 42 106 40 114 36 C104 50 86 58 66 61 C44 64 22 62 4 56 Z"
      />
      <path
        className="dragon-fire__mid"
        d="M6 55 C18 50 30 46 44 43 C58 40 70 34 80 26 C82 32 82 36 78 40 C88 38 96 36 104 30 C96 42 84 48 70 52 C78 53 86 52 94 50 C84 56 70 59 54 59 C36 60 20 59 6 55 Z"
      />
      <path
        className="dragon-fire__core"
        d="M8 55 C20 52 32 49 46 47 C58 45 66 42 74 36 C72 42 74 45 80 45 C72 51 60 54 48 55 C34 56 20 56 8 55 Z"
      />
    </svg>
  );
}

export default function DragonBridge() {
  return (
    <div className="dragon-bridge">
      <div className="dragon-bridge__skyline" role="img" aria-label="Illustration of Da Nang's Dragon Bridge" />
      <div className="dragon-bridge__reflection" />

      <svg className="dragon-bridge__leds dragon-bridge__leds--dragon" viewBox="0 0 1920 330" aria-hidden="true">
        <path d={DRAGON_LEDS} />
      </svg>
      <svg className="dragon-bridge__leds dragon-bridge__leds--deck" viewBox="0 0 1920 330" aria-hidden="true">
        <path d={DECK_LEDS} />
      </svg>
      <svg className="dragon-bridge__water" viewBox="0 0 1920 193" aria-hidden="true">
        <path d={DRAGON_STREAKS} />
        <path className="dragon-bridge__water-deck" d={DECK_STREAKS} />
      </svg>

      <svg className="dragon-fire__defs" aria-hidden="true">
        <filter id="dragon-fire-soft-edge" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="3" />
        </filter>
        <filter id="dragon-fire-soft-middle" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="1.5" />
        </filter>
      </svg>
      <div className="dragon-fire" aria-hidden="true">
        <span className="dragon-fire__glow" />
        <Flame />
      </div>
      <div className="dragon-fire dragon-fire--reflection" aria-hidden="true">
        <span className="dragon-fire__glow" />
        <Flame />
      </div>

      <a
        id="More-info2"
        target="_blank"
        rel="noreferrer"
        href="https://www.vietnamairlines.com/hk/en/plan-book/travel/travel-guide/dragon-bridge-danang#3.-dragon-bridge-danang-fire-show:-all-you-need-to-know"
        aria-label="Learn about the Dragon Bridge fire show"
      >
        <img id="info2-icon" alt="" src="/More-info2.png" />
      </a>
    </div>
  );
}
