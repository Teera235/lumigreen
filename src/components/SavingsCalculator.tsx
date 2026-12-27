"use client";

import { useState } from "react";
import { type SavingsInput, TEST_SETUP, savings } from "@/lib/savings";

const FIELDS: { key: keyof SavingsInput; label: string; unit: string; min: number; max: number; step: number; scale?: number }[] = [
  { key: "oldWatts", label: "หลอดเดิม", unit: "W", min: 20, max: 200, step: 5 },
  { key: "ledWatts", label: "LED ในท่อ", unit: "W", min: 10, max: 60, step: 5 },
  { key: "pipeShare", label: "แดดแทนแสง LED ได้", unit: "%", min: 0, max: 90, step: 1, scale: 100 },
  { key: "hours", label: "เปิดวันละ", unit: "ชั่วโมง", min: 1, max: 24, step: 1 },
  { key: "days", label: "ปีละ", unit: "วัน", min: 100, max: 365, step: 5 },
  { key: "tariff", label: "ค่าไฟหน่วยละ", unit: "บาท", min: 2, max: 8, step: 0.1 },
  { key: "cost", label: "ราคาต่อชุด", unit: "บาท", min: 3000, max: 20000, step: 500 },
];

const n = (v: number, d = 0) => v.toLocaleString("th-TH", { maximumFractionDigits: d, minimumFractionDigits: d });

export default function SavingsCalculator() {
  const [input, setInput] = useState(TEST_SETUP);
  const r = savings(input);
  const max = Math.max(r.oldKwh, r.newKwh, 1);
  const changed = FIELDS.some((f) => input[f.key] !== TEST_SETUP[f.key]);

  return (
    <div className="calc">
      <div className="calc-fields">
        {FIELDS.map((f) => {
          const scale = f.scale ?? 1;
          const value = Math.round(input[f.key] * scale * 100) / 100;
          return (
            <div className="field" key={f.key}>
              <label htmlFor={f.key}>
                {f.label}
                <output htmlFor={f.key}>
                  {n(value, f.key === "tariff" ? 1 : 0)} {f.unit}
                </output>
              </label>
              <input
                id={f.key}
                type="range"
                min={f.min}
                max={f.max}
                step={f.step}
                value={value}
                onChange={(e) => setInput({ ...input, [f.key]: Number(e.target.value) / scale })}
              />
            </div>
          );
        })}
        <button type="button" disabled={!changed} onClick={() => setInput(TEST_SETUP)}>
          กลับไปใช้ค่าจากห้องทดสอบ
        </button>
      </div>

      <div className="calc-result" aria-live="polite">
        <p className="calc-answer">
          {r.payback === null
            ? "ค่านี้ไม่ช่วยประหยัดไฟ"
            : `คืนทุนใน ${n(r.payback, 1)} ปี`}
        </p>
        <p>
          ประหยัดปีละ {n(r.baht)} บาทต่อชุด ลด CO₂ {n(r.co2)} กก.
        </p>
        <div className="bars">
          <div>
            <span>หลอดเดิม</span>
            <b style={{ width: `${(r.oldKwh / max) * 100}%` }} className="bar-old" />
            <span>{n(r.oldKwh)} kWh</span>
          </div>
          <div>
            <span>LumiGreen</span>
            <b style={{ width: `${(r.newKwh / max) * 100}%` }} className="bar-new" />
            <span>{n(r.newKwh)} kWh</span>
          </div>
        </div>
        <p>
          ในไฟที่ลดลงนี้ {n(r.fromLed)} kWh มาจากการเปลี่ยนหลอดเป็น LED และ {n(r.fromPipe)} kWh มาจากแดดในท่อ
        </p>
        <p className="note">คิดต่อหนึ่งชุด ไม่รวมค่าซ่อมบำรุงและดอกเบี้ย</p>
      </div>
    </div>
  );
}
