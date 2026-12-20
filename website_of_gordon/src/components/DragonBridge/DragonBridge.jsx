import PropTypes from 'prop-types';
import './DragonBridge.css';

// Traced from the alpha of City.png (1920×330).
const DRAGON_LEDS =
  'M518 217 L520 198 L522 193 L524 192 L528 192 L542 199 L550 201 L564 201 L566 202 L572 202 L588 206 L594 209 L596 209 L614 220 L626 232 L632 241 L642 232 L648 228 L666 219 L668 219 L674 216 L696 210 L700 210 L708 208 L714 208 L716 207 L728 207 L730 206 L762 207 L764 208 L770 208 L782 211 L786 211 L812 219 L828 227 L830 229 L834 231 L836 231 L842 216 L850 201 L860 187 L876 171 L892 160 L902 155 L904 155 L910 152 L926 148 L932 148 L934 147 L948 147 L950 148 L956 148 L970 151 L974 153 L976 153 L998 164 L1006 170 L1018 181 L1028 193 L1034 202 L1044 222 L1048 234 L1052 231 L1074 220 L1076 220 L1082 217 L1106 211 L1118 210 L1120 209 L1130 209 L1132 208 L1156 208 L1158 209 L1176 210 L1204 216 L1216 221 L1218 221 L1234 229 L1246 238 L1248 237 L1253 231 L1260 225 L1267 220 L1286 210 L1296 207 L1301 204 L1301 200 L1296 197 L1285 194 L1279 191 L1278 190 L1282 187 L1287 188 L1298 189 L1306 187 L1312 184 L1322 181 L1331 181 L1338 183 L1341 185 L1355 186 L1361 183 L1369 180 L1377 178 L1382 183 L1386 189 L1386 191';
const DECK_LEDS = 'M486 264 L614 264 M658 264 L820 264 M858 264 L1026 264 M1064 264 L1224 264 M1266 264 L1432 264';

// Seeded random picks from window spots that fit inside City.png's buildings.
const LIT_WINDOWS =
  'M1656 26h6v8h-6z M1684 26h6v8h-6z M1656 44h6v8h-6z M1684 44h6v8h-6z M1712 44h6v8h-6z M1726 44h6v8h-6z M1684 62h6v8h-6z M1698 80h6v8h-6z M186 98h6v8h-6z M200 98h6v8h-6z M242 98h6v8h-6z M1698 98h6v8h-6z M1712 98h6v8h-6z M228 134h6v8h-6z M1656 134h6v8h-6z M1684 134h6v8h-6z M1712 152h6v8h-6z M214 170h6v8h-6z M242 170h6v8h-6z M256 170h6v8h-6z M1656 170h6v8h-6z M1684 170h6v8h-6z M1852 170h6v8h-6z M214 188h6v8h-6z M228 188h6v8h-6z M312 188h6v8h-6z M1600 188h6v8h-6z M1698 188h6v8h-6z M1726 188h6v8h-6z M1852 188h6v8h-6z M1880 188h6v8h-6z M1908 188h6v8h-6z M18 206h6v8h-6z M32 206h6v8h-6z M46 206h6v8h-6z M186 206h6v8h-6z M228 206h6v8h-6z M284 206h6v8h-6z M354 206h6v8h-6z M368 206h6v8h-6z M1586 206h6v8h-6z M1600 206h6v8h-6z M1642 206h6v8h-6z M1670 206h6v8h-6z M1880 206h6v8h-6z M186 224h6v8h-6z M200 224h6v8h-6z M368 224h6v8h-6z M1642 224h6v8h-6z M1726 224h6v8h-6z M1852 224h6v8h-6z M1866 224h6v8h-6z M1880 224h6v8h-6z M18 242h6v8h-6z M102 242h6v8h-6z M116 242h6v8h-6z M326 242h6v8h-6z M1446 242h6v8h-6z M1474 242h6v8h-6z M1488 242h6v8h-6z M1516 242h6v8h-6z M1628 242h6v8h-6z M74 260h6v8h-6z M88 260h6v8h-6z M116 260h6v8h-6z M144 260h6v8h-6z M200 260h6v8h-6z M242 260h6v8h-6z M368 260h6v8h-6z M424 260h6v8h-6z M466 260h6v8h-6z M1474 260h6v8h-6z M1530 260h6v8h-6z M1586 260h6v8h-6z M1614 260h6v8h-6z M1656 260h6v8h-6z M1726 260h6v8h-6z M1782 260h6v8h-6z M1796 260h6v8h-6z M1838 260h6v8h-6z M1894 260h6v8h-6z M18 278h6v8h-6z M116 278h6v8h-6z M158 278h6v8h-6z M172 278h6v8h-6z M186 278h6v8h-6z M284 278h6v8h-6z M312 278h6v8h-6z M340 278h6v8h-6z M382 278h6v8h-6z M424 278h6v8h-6z M1600 278h6v8h-6z M1614 278h6v8h-6z M1628 278h6v8h-6z M1670 278h6v8h-6z M1684 278h6v8h-6z M1796 278h6v8h-6z M32 296h6v8h-6z M116 296h6v8h-6z M144 296h6v8h-6z M172 296h6v8h-6z M186 296h6v8h-6z M354 296h6v8h-6z M396 296h6v8h-6z M1446 296h6v8h-6z M1600 296h6v8h-6z M1614 296h6v8h-6z M1642 296h6v8h-6z M1740 296h6v8h-6z M1824 296h6v8h-6z M1866 296h6v8h-6z';

// Reflection.png is City.png flipped at the waterline (y 330) and squashed to half height.
const MIRROR_INTO_WATER = 'translate(0 12) scale(1 -0.5) translate(0 -330)';

// A two-deck Han River tour boat, drawn up from its waterline at (0, 0), bow to the right.
const BOAT_BODY = 'M0 -14 H156 L144 0 H8 Z M16 -30 H132 V-13 H16 Z M32 -40 H110 V-29 H32 Z M26 -44 H118 V-39 H26 Z';

// Where each boat floats in the water; the far one is smaller and mirrored to sail right to left.
const BOATS = [
  { className: 'dragon-bridge__boat--far', transform: 'translate(0 36) scale(-0.65 0.65)' },
  { className: 'dragon-bridge__boat--near', transform: 'translate(0 70)' },
];

function Boat({ className, transform }) {
  return (
    <g className={`dragon-bridge__boat ${className}`}>
      <g transform={transform}>
        <path className="dragon-bridge__boat-body" d={BOAT_BODY} />
      </g>
    </g>
  );
}

Boat.propTypes = {
  className: PropTypes.string.isRequired,
  transform: PropTypes.string.isRequired,
};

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
      <svg className="dragon-bridge__water" viewBox="0 0 1920 193" aria-hidden="true">
        <mask id="dragon-bridge-reflection-shape">
          <image id="dragon-bridge-reflection-image" href="/Reflection.png" width="1920" height="193" preserveAspectRatio="none" />
          {/* Mirrored copies past both edges, so the ripple never drags in blank space. */}
          <use href="#dragon-bridge-reflection-image" transform="matrix(-1 0 0 1 0 0)" />
          <use href="#dragon-bridge-reflection-image" transform="matrix(-1 0 0 1 3840 0)" />
        </mask>
        <filter id="dragon-bridge-ripple" x="-5%" width="110%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.004 0.15" numOctaves="2" seed="4" />
          {/* Pins the green channel at 0.5 so ripples only push sideways. */}
          <feColorMatrix values="1 0 0 0 0  0 0 0 0 0.5  0 0 0 0 0  0 0 0 0 1" result="ripples" />
          <feDisplacementMap in="SourceGraphic" in2="ripples" scale="30" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        {/* Smear the mirrored lights down, then break them into vertical pillars. */}
        <filter
          id="dragon-bridge-lights"
          x="-5%"
          y="-80%"
          width="110%"
          height="260%"
          colorInterpolationFilters="sRGB"
        >
          <feGaussianBlur stdDeviation="2 22" />
          <feComponentTransfer result="smear">
            <feFuncA type="linear" slope="2.2" />
          </feComponentTransfer>
          <feTurbulence type="fractalNoise" baseFrequency="0.035 0.002" seed="9" />
          <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  3 0 0 0 -0.7" result="pillars" />
          <feComposite in="smear" in2="pillars" operator="in" />
        </filter>
        <g filter="url(#dragon-bridge-ripple)">
          <rect
            className="dragon-bridge__reflection"
            x="-40"
            width="2000"
            height="193"
            mask="url(#dragon-bridge-reflection-shape)"
          />
          <g className="dragon-bridge__boat-reflections">
            {BOATS.map((boat) => (
              <Boat key={boat.className} className={boat.className} transform={`${boat.transform} scale(1 -0.8)`} />
            ))}
          </g>
          <g className="dragon-bridge__lights" filter="url(#dragon-bridge-lights)">
            <g transform={MIRROR_INTO_WATER}>
              <path d={DRAGON_LEDS} />
              <path className="dragon-bridge__water-deck" d={DECK_LEDS} />
              <path className="dragon-bridge__water-windows" d={LIT_WINDOWS} />
            </g>
          </g>
        </g>
        {BOATS.map((boat) => (
          <Boat key={boat.className} {...boat} />
        ))}
      </svg>
      <div className="dragon-bridge__glow" />
      <svg className="dragon-bridge__windows" viewBox="0 0 1920 330" aria-hidden="true">
        <path d={LIT_WINDOWS} />
      </svg>

      <svg className="dragon-bridge__leds dragon-bridge__leds--dragon" viewBox="0 0 1920 330" aria-hidden="true">
        <path d={DRAGON_LEDS} />
      </svg>
      <svg className="dragon-bridge__leds dragon-bridge__leds--deck" viewBox="0 0 1920 330" aria-hidden="true">
        <path d={DECK_LEDS} />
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
