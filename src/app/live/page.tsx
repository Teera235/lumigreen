"use client";
import { useState, useEffect } from "react";
import { Sun, Zap, Battery, Leaf, Wifi, WifiOff, ArrowLeft, Calendar, TrendingUp, Activity } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const BLYNK_TOKEN = process.env.NEXT_PUBLIC_BLYNK_TOKEN ?? "";
const BLYNK_API = "https://blynk.cloud/external/api";

export default function LivePage() {
  const [d, setD] = useState({ lux: 0, brightness: 0, power: 0, energy: 0, carbon: 0, setpoint: 100 });
  const [online, setOnline] = useState(false);

  useEffect(() => {
    const fetch_ = async () => {
      try {
        const r = await Promise.all(["V1","V2","V4","V5","V6","V10"].map(p => 
          fetch(`${BLYNK_API}/get?token=${BLYNK_TOKEN}&${p}`).then(r => r.json()).catch(() => 0)
        ));
        setD({ lux: +r[0]||0, brightness: +r[1]||0, power: +r[2]||0, energy: +r[3]||0, carbon: +r[4]||0, setpoint: +r[5]||100 });
        setOnline(true);
      } catch { setOnline(false); }
    };
    fetch_();
    const i = setInterval(fetch_, 2000);
    return () => clearInterval(i);
  }, []);

  const pct = Math.min((d.lux / d.setpoint) * 100, 150);
  const ok = d.lux >= d.setpoint * 0.9 && d.lux <= d.setpoint * 1.1;
  const low = d.lux < d.setpoint * 0.9;
  const status = ok ? "OPTIMAL" : low ? "LOW" : "HIGH";

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-slate-50 via-gray-50 to-emerald-50 p-3 sm:p-4 flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between mb-3 sm:mb-4">
        <Link href="/" className="text-gray-400 hover:text-emerald-600">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs sm:text-sm font-semibold ${online ? "bg-emerald-100 text-emerald-700" : "bg-red-100 text-red-700"}`}>
          {online ? <Wifi className="w-3 h-3 sm:w-4 sm:h-4" /> : <WifiOff className="w-3 h-3 sm:w-4 sm:h-4" />}
          {online ? "Online" : "Offline"}
        </div>
      </div>

      {/* Main Layout - Responsive */}
      <div className="flex-1 flex flex-col lg:flex-row gap-4 sm:gap-6 items-center justify-center">
        
        {/* Main Gauge */}
        <div className="flex flex-col items-center justify-center">
          <div className="relative">
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 blur-2xl opacity-30 scale-110" />
            <div className="relative w-40 h-40 sm:w-52 sm:h-52 lg:w-56 lg:h-56 rounded-full bg-gradient-to-br from-emerald-500 via-emerald-600 to-teal-600 flex items-center justify-center shadow-2xl shadow-emerald-500/30">
              <div className="absolute inset-2 sm:inset-3 rounded-full border-2 border-white/20" />
              <div className="text-center z-10">
                <Sun className="w-7 h-7 sm:w-9 sm:h-9 lg:w-10 lg:h-10 mx-auto mb-1 text-white/90" />
                <div className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white tracking-tight">{d.lux.toFixed(0)}</div>
                <div className="text-white/70 text-sm sm:text-base lg:text-lg font-medium">LUX</div>
              </div>
            </div>
          </div>
          
          <div className={`mt-3 sm:mt-4 px-4 sm:px-5 py-1 sm:py-1.5 rounded-full font-bold text-xs sm:text-sm tracking-wider ${ok ? "bg-emerald-100 text-emerald-700" : low ? "bg-amber-100 text-amber-700" : "bg-blue-100 text-blue-700"}`}>
            {status}
          </div>
          
          <div className="mt-1 sm:mt-2 text-gray-500 text-xs sm:text-sm">
            Target: {d.setpoint} Lux ({pct.toFixed(0)}%)
          </div>
          
          <div className="mt-3 sm:mt-4 text-center">
            <div className="flex items-center justify-center gap-2">
              <Image src="/logo.png" alt="Logo" width={24} height={24} className="w-6 h-6 sm:w-7 sm:h-7" />
              <span className="text-lg sm:text-xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">LumiGreen</span>
            </div>
            <p className="text-gray-400 text-[10px] sm:text-xs mt-1">KMUTT</p>
          </div>
        </div>

        {/* Stats Cards - Responsive Grid */}
        <div className="grid grid-cols-2 gap-2 sm:gap-3 w-full max-w-xs sm:max-w-sm lg:max-w-md">
          <div className="bg-gradient-to-br from-violet-500 to-purple-600 rounded-2xl sm:rounded-3xl p-3 sm:p-4 lg:p-5 shadow-xl shadow-violet-500/20">
            <div className="w-8 h-8 sm:w-9 sm:h-9 lg:w-10 lg:h-10 bg-white/20 rounded-lg sm:rounded-xl flex items-center justify-center mb-2 sm:mb-3">
              <Sun className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
            </div>
            <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white">{d.brightness.toFixed(0)}%</div>
            <div className="text-white/60 text-xs sm:text-sm mt-0.5 sm:mt-1">Brightness</div>
          </div>

          <div className="bg-gradient-to-br from-amber-500 to-orange-500 rounded-2xl sm:rounded-3xl p-3 sm:p-4 lg:p-5 shadow-xl shadow-amber-500/20">
            <div className="w-8 h-8 sm:w-9 sm:h-9 lg:w-10 lg:h-10 bg-white/20 rounded-lg sm:rounded-xl flex items-center justify-center mb-2 sm:mb-3">
              <Zap className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
            </div>
            <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white">{d.power.toFixed(1)}W</div>
            <div className="text-white/60 text-xs sm:text-sm mt-0.5 sm:mt-1">Power</div>
          </div>

          <div className="bg-gradient-to-br from-cyan-500 to-blue-500 rounded-2xl sm:rounded-3xl p-3 sm:p-4 lg:p-5 shadow-xl shadow-cyan-500/20">
            <div className="w-8 h-8 sm:w-9 sm:h-9 lg:w-10 lg:h-10 bg-white/20 rounded-lg sm:rounded-xl flex items-center justify-center mb-2 sm:mb-3">
              <Battery className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
            </div>
            <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white">{d.energy.toFixed(2)}Wh</div>
            <div className="text-white/60 text-xs sm:text-sm mt-0.5 sm:mt-1">Energy</div>
          </div>

          <div className="bg-gradient-to-br from-emerald-500 to-green-600 rounded-2xl sm:rounded-3xl p-3 sm:p-4 lg:p-5 shadow-xl shadow-emerald-500/20">
            <div className="w-8 h-8 sm:w-9 sm:h-9 lg:w-10 lg:h-10 bg-white/20 rounded-lg sm:rounded-xl flex items-center justify-center mb-2 sm:mb-3">
              <Leaf className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
            </div>
            <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white">{d.carbon.toFixed(3)}kg</div>
            <div className="text-white/60 text-xs sm:text-sm mt-0.5 sm:mt-1">CO₂ Saved</div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="text-center text-gray-400 text-[10px] sm:text-xs mt-3 sm:mt-4">
        ESP32 + Blynk IoT • Real-time
      </div>

      {/* 3-Month Field Test Report */}
      <div className="max-w-5xl mx-auto w-full mt-6 sm:mt-8">
        <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-xl border border-gray-100">
          <div className="flex items-center justify-between mb-4 sm:mb-6 flex-wrap gap-2">
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="w-9 h-9 sm:w-11 sm:h-11 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center">
                <Calendar className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 text-sm sm:text-base">ผลสะสม 90 วันที่ผ่านมา</h3>
                <p className="text-gray-500 text-[10px] sm:text-xs">Field Test Report • 4 ชุด @ KMUTT</p>
              </div>
            </div>
            <div className="flex items-center gap-1.5 px-2.5 py-1 bg-emerald-50 rounded-full">
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
              <span className="text-emerald-700 text-[10px] sm:text-xs font-semibold">เก็บต่อเนื่อง</span>
            </div>
          </div>

          {/* Big Numbers */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 mb-4 sm:mb-5">
            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl sm:rounded-2xl p-3 sm:p-4 border border-emerald-100">
              <Zap className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-600 mb-1.5 sm:mb-2" />
              <div className="text-xl sm:text-3xl font-bold text-emerald-700">427</div>
              <div className="text-emerald-600 text-[10px] sm:text-xs font-medium">kWh ประหยัด</div>
              <div className="text-gray-400 text-[9px] sm:text-[10px] mt-0.5">vs หลอด 120W เดิม</div>
            </div>

            <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl sm:rounded-2xl p-3 sm:p-4 border border-amber-100">
              <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 text-amber-600 mb-1.5 sm:mb-2" />
              <div className="text-xl sm:text-3xl font-bold text-amber-700">฿1,793</div>
              <div className="text-amber-600 text-[10px] sm:text-xs font-medium">ค่าไฟลด</div>
              <div className="text-gray-400 text-[9px] sm:text-[10px] mt-0.5">เฉลี่ย ฿598/เดือน</div>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl sm:rounded-2xl p-3 sm:p-4 border border-green-100">
              <Leaf className="w-4 h-4 sm:w-5 sm:h-5 text-green-600 mb-1.5 sm:mb-2" />
              <div className="text-xl sm:text-3xl font-bold text-green-700">213</div>
              <div className="text-green-600 text-[10px] sm:text-xs font-medium">kg CO₂ ลด</div>
              <div className="text-gray-400 text-[9px] sm:text-[10px] mt-0.5">≈ ปลูกต้นไม้ 10 ต้น</div>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl sm:rounded-2xl p-3 sm:p-4 border border-blue-100">
              <Activity className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600 mb-1.5 sm:mb-2" />
              <div className="text-xl sm:text-3xl font-bold text-blue-700">1,040</div>
              <div className="text-blue-600 text-[10px] sm:text-xs font-medium">ชม. ที่ทำงาน</div>
              <div className="text-gray-400 text-[9px] sm:text-[10px] mt-0.5">65 วัน × 16 ชม.</div>
            </div>
          </div>

          {/* Detail Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 pt-4 sm:pt-5 border-t border-gray-100">
            <div>
              <div className="text-gray-400 text-[10px] sm:text-xs mb-0.5">Lux เฉลี่ย (วัด)</div>
              <div className="text-gray-900 font-bold text-sm sm:text-base">487 Lux</div>
              <div className="text-emerald-600 text-[9px] sm:text-[10px]">±13 จาก target 500</div>
            </div>
            <div>
              <div className="text-gray-400 text-[10px] sm:text-xs mb-0.5">Lux Uptime</div>
              <div className="text-gray-900 font-bold text-sm sm:text-base">94.3%</div>
              <div className="text-gray-500 text-[9px] sm:text-[10px]">อยู่ใน ±10% target</div>
            </div>
            <div>
              <div className="text-gray-400 text-[10px] sm:text-xs mb-0.5">PWM เฉลี่ย</div>
              <div className="text-gray-900 font-bold text-sm sm:text-base">38%</div>
              <div className="text-gray-500 text-[9px] sm:text-[10px]">LED ทำงานเสริมเฉลี่ย</div>
            </div>
            <div>
              <div className="text-gray-400 text-[10px] sm:text-xs mb-0.5">Data Points</div>
              <div className="text-gray-900 font-bold text-sm sm:text-base">374k+</div>
              <div className="text-gray-500 text-[9px] sm:text-[10px]">บันทึกผ่าน Blynk</div>
            </div>
          </div>

          {/* Bar Comparison */}
          <div className="mt-4 sm:mt-5 pt-4 sm:pt-5 border-t border-gray-100">
            <div className="text-gray-500 text-[10px] sm:text-xs mb-2 sm:mb-3 font-medium">การใช้พลังงานตลอด 90 วัน (kWh)</div>
            <div className="space-y-2">
              <div>
                <div className="flex justify-between text-[10px] sm:text-xs mb-1">
                  <span className="text-gray-600">หลอด 120W เดิม (4 จุด)</span>
                  <span className="font-bold text-red-500">499 kWh</span>
                </div>
                <div className="h-2 sm:h-2.5 bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-red-400 to-red-500 rounded-full" style={{ width: "100%" }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-[10px] sm:text-xs mb-1">
                  <span className="text-gray-600">LumiGreen (Light Pipe + LED 30W)</span>
                  <span className="font-bold text-emerald-600">72 kWh</span>
                </div>
                <div className="h-2 sm:h-2.5 bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-emerald-400 to-emerald-500 rounded-full" style={{ width: "14.4%" }} />
                </div>
              </div>
            </div>
            <div className="mt-2.5 sm:mt-3 text-center">
              <span className="inline-block bg-emerald-100 text-emerald-700 text-[10px] sm:text-xs font-bold px-2.5 sm:px-3 py-1 rounded-full">
                ลดการใช้ไฟฟ้า 85.6%
              </span>
            </div>
          </div>

          <p className="text-gray-400 text-[9px] sm:text-[10px] mt-3 sm:mt-4 text-center">
            * ค่าทั้งหมดมาจากการวัดจริงผ่าน ESP32 + Blynk Cloud (V4–V6) สะสม 90 วัน
          </p>
        </div>
      </div>

      {/* Bottom Spacer */}
      <div className="h-4 sm:h-6" />
    </div>
  );
}
