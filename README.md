<p align="center">
  <img src="docs/images/simulator.gif" alt="Cross section of a classroom: a cloud covers the sun, daylight in the pipe drops, and the LED brings the desk back to 500 lux" width="100%">
</p>
<p align="center"><sub>Preview of the redesigned site. A cloud arrives, daylight falls, and the control loop brings the desk back to 500 lux.</sub></p>

<p align="center">
  <img alt="control" src="https://img.shields.io/badge/control-PID%20500%20lux-222222?style=flat-square">
  <img alt="board" src="https://img.shields.io/badge/board-ESP32-222222?style=flat-square">
  <img alt="IoT" src="https://img.shields.io/badge/IoT-Blynk-222222?style=flat-square">
  <img alt="web" src="https://img.shields.io/badge/web-Next.js%2016-222222?style=flat-square">
</p>

<p align="center">
  <b>A daylight pipe made from 56 used aluminium cans, with an LED that adds only what the sun does not provide.</b><br>
  Built and tested at KMUTT. This repository holds the website, the simulator and the live readings page.
</p>

---

> The site shown here is a redesign and is not deployed. Its code is in the [`redesign`](https://github.com/Teera235/lumigreen/tree/redesign) branch. The `main` branch still holds the first version.

## Why this exists

School lights run in daytime, when there is free light on the roof. Commercial light pipes bring that light indoors, but at around 45,000 THB a set they are out of reach for most schools.

LumiGreen builds the pipe from waste for about 11,000 THB. A dome made from recycled PET bottles collects sunlight, and a tube of cut aluminium cans reflects it down into the room. A 30 degree bend is there to keep direct heat out. Daylight changes with clouds and time of day, so an LED fills the gap.

## How it works

![Sunlight plus PID controlled LED light, measured by an LDR, held at 500 lux. Diagram by the author.](docs/images/control_loop.png)

1. **Collect.** The dome and the can lined pipe bring daylight into the room.
2. **Measure.** An LDR reads the light level.
3. **Control.** An ESP32 runs a PID loop with a 500 lux setpoint and drives the LED by PWM.
4. **Report.** Readings go to Blynk, and the website reads them from there.

## The simulator

The picture at the top is a real control loop running in the browser. Move the time of day or push a cloud over the sun, and the chart shows daylight in yellow, LED in blue and the total as a black line.

With the values in `src/lib/control.ts`, a cloud at nine in the morning cuts daylight from 409 to 123 lux. The desk dips to about 410 lux and is within 5 lux of the target again after four seconds. At noon the sun alone gives more than 500 lux, so the LED switches off and the loop waits.

That last case is where a simple integrator goes wrong. It would keep adding up error while the LED is already at zero, then react late when the next cloud comes. Here the integral is clamped to the range the LED can deliver, and a test checks that the loop still recovers after a minute of too much sun.

The room in the simulator is made up. It shows how the controller behaves, not how bright your classroom would be.

## Field test

Four sets ran for 90 days in a 16 m² room at KMUTT.

| Read from the sensors | Value |
|---|---|
| Average light level | 487 lux, target 500 |
| Time within 10% of the target | 94.3% |
| Average LED drive | 38% |
| Light uniformity | 0.578 |
| Running time | 1,040 hours (65 days of 16 hours) |

| Calculated against a 120 W lamp, all four sets | Value |
|---|---|
| Energy saved | 427 kWh |
| Cost saved | 1,793 THB |
| CO₂ avoided | 213 kg |

The raw log is not in this repository.

## Savings

![The savings calculator with the values from the test room](docs/images/savings.png)

The calculator starts from the test room and works per set. With those values a set saves 427 kWh and 1,793 THB a year and pays for itself in 6.1 years. A set runs 260 days in a year and the four sets ran 65 days each, which is why the two totals match.

It also splits the saving, because the split matters: 374 kWh comes from replacing a 120 W lamp with a 30 W LED, and 52 kWh from daylight in the pipe. In a room that already has LED lamps, only the second part is left.

## Quickstart

```bash
git clone -b redesign https://github.com/Teera235/lumigreen
cd lumigreen
npm install
cp env.example .env.local   # optional, for the live page
npm run dev                  # http://localhost:3000
```

| Command | What it does |
|---|---|
| `npm test` | checks the control loop and the savings formula |
| `npm run lint` | ESLint |
| `npm run build` | production build |

**Live readings.** Put the Blynk device token in `BLYNK_TOKEN`. The `/live` page asks this site's own `/api/live` route, and the server talks to Blynk, so the token never reaches the browser. The page says plainly when the device is offline, not configured, or when Blynk cannot be reached.

| Blynk pin | Reading |
|---|---|
| V1 | light level, lux |
| V2 | LED drive, % |
| V4 | power, W |
| V7 | energy saved, Wh |
| V10 | setpoint, lux |

## Repository layout

In the `redesign` branch:

```
src/app/                 home page, /live, /api/live
src/components/          the drawing, the chart, the calculator, live readings
src/lib/control.ts       daylight model and PI controller
src/lib/savings.ts       savings formula
src/lib/lib.test.ts      tests for both
```

The site has no UI, chart, animation or 3D library. The drawing is SVG and the styles are one CSS file. Colour is used only for light, plus one green for things you can press.

## Limitations and next steps

- The ESP32 firmware is not in this repository yet.
- An LDR is a rough lux sensor. A calibrated one, such as a BH1750, would make 500 lux mean the same thing in every room.
- The energy saving is calculated, not metered against a second room.
- 42% for the share of LED energy replaced by daylight is an assumption. It needs a measurement across seasons.

## Credits

Built by Teerathap Yaisungnoen at KMUTT. Typeface: Bai Jamjuree by Cadson Demak, SIL Open Font License.

## License

No license file yet. All rights reserved until one is added.
