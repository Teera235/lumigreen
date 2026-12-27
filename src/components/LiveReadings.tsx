"use client";

import { useEffect, useState } from "react";

type Reading = {
  status: "loading" | "online" | "offline" | "unconfigured" | "unreachable";
  at?: number;
  lux?: number | null;
  pwm?: number | null;
  power?: number | null;
  saved?: number | null;
  setpoint?: number | null;
};

const MESSAGE: Record<Reading["status"], [string, string]> = {
  loading: ["กำลังอ่านค่าจากอุปกรณ์", ""],
  online: ["", ""],
  offline: ["อุปกรณ์ไม่ได้ออนไลน์", "ตรวจไฟเลี้ยงและ Wi-Fi ของ ESP32 หน้านี้จะลองใหม่เองทุก 5 วินาที"],
  unconfigured: ["ยังไม่ได้เชื่อมอุปกรณ์", "ตั้งค่า BLYNK_TOKEN บนเซิร์ฟเวอร์ แล้วเปิดหน้านี้ใหม่"],
  unreachable: ["ติดต่อ Blynk ไม่ได้", "ตรวจอินเทอร์เน็ตของเซิร์ฟเวอร์ หน้านี้จะลองใหม่เองทุก 5 วินาที"],
};

const show = (v: number | null | undefined, d = 0) =>
  v === null || v === undefined ? "ไม่มีค่า" : v.toLocaleString("th-TH", { maximumFractionDigits: d });

export default function LiveReadings() {
  const [r, setR] = useState<Reading>({ status: "loading" });

  useEffect(() => {
    let stop = false;
    let timer: ReturnType<typeof setTimeout>;
    const poll = async () => {
      let next: Reading;
      try {
        next = await (await fetch("/api/live", { cache: "no-store" })).json();
      } catch {
        next = { status: "unreachable" };
      }
      if (stop) return;
      setR(next);
      if (next.status !== "unconfigured") timer = setTimeout(poll, next.status === "online" ? 2000 : 5000);
    };
    poll();
    return () => {
      stop = true;
      clearTimeout(timer);
    };
  }, []);

  if (r.status !== "online") {
    const [title, hint] = MESSAGE[r.status];
    return (
      <div role="status">
        <h1>{title}</h1>
        {hint && <p className="lead">{hint}</p>}
      </div>
    );
  }

  const target = r.setpoint || 500;
  const lux = r.lux ?? null;
  const top = target * 1.4;

  return (
    <>
      <h1>{lux === null ? "เซนเซอร์แสงไม่ส่งค่า" : `ตอนนี้ ${show(lux)} lux`}</h1>
      {lux !== null && (
        <div className="gauge" role="img" aria-label={`${show(lux)} lux จากเป้าหมาย ${show(target)} lux`}>
          <b style={{ width: `${Math.min(100, (lux / top) * 100)}%` }} />
          <i style={{ left: `${(target / top) * 100}%` }}>
            <span>เป้าหมาย {show(target)}</span>
          </i>
        </div>
      )}
      <table>
        <tbody>
          <tr><td>LED ทำงาน</td><td>{show(r.pwm)}%</td></tr>
          <tr><td>กำลังไฟ</td><td>{show(r.power, 1)} W</td></tr>
          <tr><td>ไฟที่ประหยัดสะสม</td><td>{show(r.saved, 1)} Wh</td></tr>
        </tbody>
      </table>
      <p className="note">
        อ่านล่าสุด {new Date(r.at ?? 0).toLocaleTimeString("th-TH")}
      </p>
    </>
  );
}
