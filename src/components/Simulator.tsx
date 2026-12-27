"use client";

import { useEffect, useRef, useState } from "react";
import { DT, type LoopState, ledLux, settled, step } from "@/lib/control";
import Section from "./Section";
import Trace from "./Trace";

const START = 9;
const LENGTH = 200; // 20 s at 10 samples per second

const clock = (h: number) =>
  `${String(Math.floor(h)).padStart(2, "0")}:${String(Math.round((h % 1) * 60)).padStart(2, "0")}`;

export default function Simulator({ children }: { children: React.ReactNode }) {
  const [hour, setHour] = useState(START);
  const [cloudy, setCloudy] = useState(false);
  const [history, setHistory] = useState<LoopState[]>(() => Array(LENGTH).fill(settled(START)));
  const input = useRef({ hour, cloudy });
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    input.current = { hour, cloudy };
  }, [hour, cloudy]);

  useEffect(() => {
    // Two controller steps per drawn frame, and only while the drawing is on screen.
    let visible = true;
    const seen = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    if (root.current) seen.observe(root.current);
    const id = setInterval(() => {
      if (!visible || document.hidden) return;
      setHistory((h) => {
        const { hour, cloudy } = input.current;
        const next = step(step(h[h.length - 1], hour, cloudy), hour, cloudy);
        return [...h.slice(1), next];
      });
    }, DT * 2000);
    return () => {
      clearInterval(id);
      seen.disconnect();
    };
  }, []);

  useEffect(() => {
    // One cloud passes after load, to show what the system does.
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const on = setTimeout(() => setCloudy(true), 1800);
    const off = setTimeout(() => setCloudy(false), 8500);
    return () => {
      clearTimeout(on);
      clearTimeout(off);
    };
  }, []);

  const now = history[history.length - 1];

  return (
    <div className="sim" ref={root}>
      <div className="sim-stage">
        <div className="sim-copy">{children}</div>
        <div className="sim-window">
          <Section state={now} hour={hour} />
        </div>
      </div>
      <div className="sim-panel">
        <div className="sim-controls">
          <label htmlFor="hour">
            เวลา <output htmlFor="hour">{clock(hour)}</output>
          </label>
          <input
            id="hour"
            type="range"
            min={6}
            max={18}
            step={0.25}
            value={hour}
            aria-valuetext={clock(hour)}
            onChange={(e) => setHour(Number(e.target.value))}
          />
          <button type="button" aria-pressed={cloudy} onClick={() => setCloudy((c) => !c)}>
            {cloudy ? "เลื่อนเมฆออก" : "เลื่อนเมฆมาบัง"}
          </button>
          <dl>
            <div><dt>แดด</dt><dd>{Math.round(now.daylight)} lux</dd></div>
            <div><dt>LED</dt><dd>{Math.round(ledLux(now))} lux</dd></div>
            <div><dt>บนโต๊ะ</dt><dd>{Math.round(now.total)} lux</dd></div>
          </dl>
        </div>
        <Trace history={history} length={LENGTH} />
      </div>
      <p className="note sim-note">
        ภาพนี้เป็นการจำลอง คุมด้วยลูป PI ที่รันในเบราว์เซอร์ ค่าแสงสมมติขึ้นเพื่อให้เห็นการทำงาน
      </p>
    </div>
  );
}
