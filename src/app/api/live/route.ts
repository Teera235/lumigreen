/**
 * Reads the device through Blynk on the server, so the device token never
 * reaches the browser.
 */
const SERVER = process.env.BLYNK_SERVER ?? "https://blynk.cloud/external/api";
const PINS = { lux: "V1", pwm: "V2", power: "V4", saved: "V7", setpoint: "V10" } as const;

export const dynamic = "force-dynamic";

async function get(path: string, token: string): Promise<unknown> {
  const res = await fetch(`${SERVER}/${path}${path.includes("?") ? "&" : "?"}token=${token}`, {
    cache: "no-store",
    signal: AbortSignal.timeout(4000),
  });
  if (!res.ok) throw new Error(`Blynk answered ${res.status}`);
  return res.json();
}

export async function GET() {
  // The second name is what earlier deployments used.
  const token = process.env.BLYNK_TOKEN ?? process.env.NEXT_PUBLIC_BLYNK_TOKEN;
  if (!token) return Response.json({ status: "unconfigured" });

  try {
    if ((await get("isHardwareConnected", token)) !== true) {
      return Response.json({ status: "offline" });
    }
    const entries = await Promise.all(
      Object.entries(PINS).map(async ([name, pin]) => {
        const raw = await get(`get?${pin}`, token);
        const value = Number(Array.isArray(raw) ? raw[0] : raw);
        return [name, Number.isFinite(value) ? value : null] as const;
      }),
    );
    return Response.json({ status: "online", at: Date.now(), ...Object.fromEntries(entries) });
  } catch {
    return Response.json({ status: "unreachable" }, { status: 502 });
  }
}
