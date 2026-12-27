/**
 * A small simulation of the lighting loop: daylight + LED, measured by a slow
 * light sensor, held at a setpoint by a PI controller. The numbers for the room
 * are illustrative; the controller structure is the point.
 */
export const SETPOINT = 500; // lux on the desk
export const DT = 0.05; // s, controller period

const DAYLIGHT_PEAK = 620; // lux on the desk at noon, clear sky
const LED_MAX = 560; // lux on the desk at 100% PWM
const SENSOR_TAU = 0.25; // s, LDR and filter lag
const CLOUD_TAU = 0.7; // s, how fast a cloud edge passes
const CLOUD_PASS = 0.3; // share of daylight that gets through a cloud
const KP = 0.0006; // PWM share per lux
const KI = 0.0042; // PWM share per lux second

export interface LoopState {
  cloud: number; // 1 clear, CLOUD_PASS covered
  sensor: number; // filtered lux reading
  integral: number; // PWM share
  led: number; // PWM share, 0 to 1
  daylight: number;
  total: number;
}

export function clearSky(hour: number): number {
  const x = (hour - 6) / 12;
  if (x <= 0 || x >= 1) return 0;
  return DAYLIGHT_PEAK * Math.pow(Math.sin(Math.PI * x), 1.2);
}

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

/** The state after the loop has settled at a given hour under a clear sky. */
export function settled(hour: number): LoopState {
  const daylight = clearSky(hour);
  const led = clamp((SETPOINT - daylight) / LED_MAX, 0, 1);
  const total = daylight + led * LED_MAX;
  return { cloud: 1, sensor: total, integral: led, led, daylight, total };
}

export function step(s: LoopState, hour: number, cloudy: boolean): LoopState {
  const target = cloudy ? CLOUD_PASS : 1;
  const cloud = s.cloud + ((target - s.cloud) * DT) / CLOUD_TAU;
  const daylight = clearSky(hour) * cloud;
  const sensor = s.sensor + ((s.total - s.sensor) * DT) / SENSOR_TAU;
  const error = SETPOINT - sensor;
  // Clamping the integral keeps it from winding up while the sun alone is too bright.
  const integral = clamp(s.integral + KI * error * DT, 0, 1);
  const led = clamp(integral + KP * error, 0, 1);
  return { cloud, sensor, integral, led, daylight, total: daylight + led * LED_MAX };
}

export const ledLux = (s: LoopState) => s.led * LED_MAX;
