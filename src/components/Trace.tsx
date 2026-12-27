import { SETPOINT, type LoopState, ledLux } from "@/lib/control";

const W = 1000;
const H = 190;
const TOP = 700; // lux at the top of the chart
const y = (lux: number) => H - (lux / TOP) * H;

/** Stacked history: daylight below, LED on top, total as the black line. */
export default function Trace({ history, length }: { history: LoopState[]; length: number }) {
  const x0 = length - history.length;
  const x = (i: number) => ((x0 + i) / (length - 1)) * W;
  const line = (f: (s: LoopState) => number) =>
    history.map((s, i) => `${x(i).toFixed(1)},${y(f(s)).toFixed(1)}`);
  const base = `${W},${H} ${x(0).toFixed(1)},${H}`;
  const day = line((s) => s.daylight);
  const total = line((s) => s.daylight + ledLux(s));

  return (
    <figure className="trace">
      <div className="trace-plot">
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true">
        <polygon points={`${day.join(" ")} ${base}`} fill="var(--sun)" />
        <polygon points={`${total.join(" ")} ${[...day].reverse().join(" ")}`} fill="var(--led)" />
        <path d={`M0 ${y(SETPOINT)} H${W}`} stroke="#000" strokeDasharray="4 5" vectorEffect="non-scaling-stroke" />
        <polyline points={total.join(" ")} fill="none" stroke="#000" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
      </svg>
      <span className="trace-target" style={{ top: `${(y(SETPOINT) / H) * 100}%` }}>
        เป้าหมาย 500 lux
      </span>
      </div>
      <figcaption>
        <span><i style={{ background: "var(--sun)" }} />แดด</span>
        <span><i style={{ background: "var(--led)" }} />LED</span>
        <span><i className="line" />แสงรวมบนโต๊ะ ย้อนหลัง 20 วินาที</span>
      </figcaption>
    </figure>
  );
}
