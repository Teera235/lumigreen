import type { LoopState } from "@/lib/control";
import { SETPOINT, ledLux } from "@/lib/control";

/*
 * Cross section of a classroom with one light pipe. Everything is a black line
 * except light itself: yellow is daylight, blue is LED.
 * The pipe sits around x = 930 so that phones can crop to it with CSS.
 */
const AXIS = "M830 218 V292 L900 413 V474";
const SEAMS: [number, number, number][] = [
  [830, 240, 0],
  [830, 262, 0],
  [840, 309.3, -30],
  [852.5, 330.9, -30],
  [865, 352.5, -30],
  [877.5, 374.1, -30],
  [890, 395.7, -30],
  [900, 436, 0],
  [900, 456, 0],
];

const roofY = (x: number) => 431 - 0.2 * x;

export default function Section({ state, hour }: { state: LoopState; hour: number }) {
  const angle = Math.PI * (1 - (hour - 6) / 12);
  const sun = { x: 930 + 205 * Math.cos(angle), y: 172 - 112 * Math.sin(angle) };
  const up = hour > 6 && hour < 18;
  const cover = (1 - state.cloud) / 0.7; // 0 clear, 1 covered
  const day = Math.min(1, state.daylight / SETPOINT);
  const led = Math.min(1, ledLux(state) / SETPOINT);
  const cloudX = sun.x + 330 * (1 - cover);

  return (
    <svg
      className="section-drawing"
      viewBox="0 0 1440 640"
      role="img"
      aria-label={`ภาพตัดห้องเรียน แดดให้แสง ${Math.round(state.daylight)} lux และ LED เติม ${Math.round(ledLux(state))} lux`}
    >
      <defs>
        <linearGradient id="fade" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#fff" />
          <stop offset="1" stopColor="#fff" stopOpacity=".35" />
        </linearGradient>
        <mask id="beam">
          <polygon points="860,486 940,486 1090,626 710,626" fill="url(#fade)" />
        </mask>
        <clipPath id="sky">
          <polygon points={`0,0 1440,0 1440,${roofY(1440)} 0,${roofY(0)}`} />
        </clipPath>
      </defs>

      {/* light */}
      <g mask="url(#beam)">
        <rect x="700" y="480" width="400" height="150" fill="var(--sun)" opacity={day} />
        <rect x="700" y="480" width="400" height="150" fill="var(--led)" opacity={led} />
      </g>
      {up && (
        <g clipPath="url(#sky)">
          <polygon
            points={`${sun.x - 14},${sun.y} ${sun.x + 14},${sun.y} 872,206 788,206`}
            fill="var(--sun)"
            opacity={0.12 + 0.5 * day}
          />
          <circle cx={sun.x} cy={sun.y} r="30" fill="var(--sun)" stroke="#000" strokeWidth="2" />
        </g>
      )}

      {/* roof, ceiling, room */}
      <g stroke="#000" strokeWidth="2" fill="none">
        <path d={`M0 ${roofY(0)} L1440 ${roofY(1440)}`} strokeWidth="3" />
        <path d={`M0 ${roofY(0) + 13} L1440 ${roofY(1440) + 13}`} />
        <path d="M0 462 H1440 M0 472 H1440" />
        <path d="M0 626 H1440" strokeWidth="3" />
      </g>

      {/* pipe */}
      <path d={AXIS} stroke="#000" strokeWidth="86" fill="none" strokeLinejoin="round" />
      <path d={AXIS} stroke="var(--can)" strokeWidth="81" fill="none" strokeLinejoin="round" />
      <path d={AXIS} stroke="#fff" strokeWidth="16" fill="none" strokeLinejoin="round" opacity=".55" transform="translate(-17 0)" />
      <g stroke="#000" strokeWidth="1.5">
        {SEAMS.map(([x, y, r]) => (
          <path key={y} d="M-41 0 H41" transform={`translate(${x} ${y}) rotate(${r})`} />
        ))}
      </g>
      <path d="M787 218 A43 40 0 0 1 873 218" fill="#fff" fillOpacity=".7" stroke="#000" strokeWidth="2" />
      <rect x="779" y="214" width="102" height="9" fill="#fff" stroke="#000" strokeWidth="2" />

      {/* diffuser with LED ring */}
      <rect x="850" y="474" width="100" height="12" rx="2" fill="#fff" stroke="#000" strokeWidth="2" />
      {[862, 881, 900, 919, 938].map((x) => (
        <circle key={x} cx={x} cy="480" r="3.4" fill="var(--led-deep)" fillOpacity={state.led} stroke="#000" strokeWidth="1" />
      ))}

      {/* desks and sensor */}
      <g stroke="#000" strokeWidth="2.5" fill="none" strokeLinecap="round">
        {[150, 390, 630, 850, 1090, 1310].map((x) => (
          <path key={x} d={`M${x} 580 h100 M${x + 10} 580 v46 M${x + 90} 580 v46 M${x + 112} 626 v-26 h26 v26 M${x + 138} 600 v-28`} />
        ))}
      </g>
      <rect x="893" y="572" width="14" height="8" fill="#000" />

      {/* cloud */}
      <g transform={`translate(${cloudX} ${sun.y + 6})`} opacity={Math.min(1, cover * 1.6)}>
        <path
          d="M-58 26 a22 22 0 0 1 2 -44 a34 34 0 0 1 62 -12 a27 27 0 0 1 44 20 a19 19 0 0 1 2 36 z"
          fill="#fff"
          stroke="#000"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </g>

      {/* callouts */}
      <g className="callout">
        <path d="M884 200 h50" />
        <text x="940" y="205">โดมรับแสงจากขวด PET</text>
        <path d="M912 338 h26" />
        <text x="944" y="343">กระป๋อง 56 ใบ งอ 30°</text>
        <path d="M954 480 h30 v18" />
        <text x="960" y="516">LED เติมแสง</text>
        <path d="M912 574 l26 -14" />
        <text x="942" y="560">เซนเซอร์แสง</text>
      </g>
    </svg>
  );
}
