<p align="center">
  <img src="public/product-sample.png" alt="The LumiGreen light pipe and its phone app" width="100%">
</p>
<p align="center"><sub>The LumiGreen light pipe kit and its app.</sub></p>

<p align="center">
  <img alt="control" src="https://img.shields.io/badge/control-PID%20500%20lux-222222?style=flat-square">
  <img alt="board" src="https://img.shields.io/badge/board-ESP32-222222?style=flat-square">
  <img alt="IoT" src="https://img.shields.io/badge/IoT-Blynk-222222?style=flat-square">
  <img alt="web" src="https://img.shields.io/badge/web-Next.js%2016-222222?style=flat-square">
</p>

<p align="center">
  <b>A daylight pipe made from used aluminium cans and recycled PET, with LEDs that only add what the sun does not provide.</b><br>
  Hardware concept, PID lighting control and a live web dashboard.
</p>

---

## Why this exists

Lighting is a steady part of a school building's electricity bill, and much of it runs in daytime, when there is free light on the roof. Commercial light pipes bring that light indoors, but they are expensive.

LumiGreen builds the pipe from waste: a dome made from recycled PET bottles collects sunlight, and a tube lined with cut aluminium cans reflects it down into the room. A 30 degree bend keeps direct heat out while still passing light. Daylight changes with clouds and time of day, so LED lights fill the gap, controlled to hold the room at a steady 500 lux.

## How it works

<img src="docs/images/hero.png" alt="LumiGreen: daylight through recycled cans, topped up by PID controlled LEDs" width="100%">

![Sunlight plus PID controlled LED light, measured by an LDR, held at 500 lux. Diagram by the author.](docs/images/control_loop.png)

1. **Collect.** The PET dome and can lined pipe bring daylight into the room.
2. **Measure.** An LDR reads the light level in the room.
3. **Control.** An ESP32 runs a PID loop with a 500 lux setpoint and sets the LED brightness by PWM. When the sun is strong, the LEDs dim; when a cloud passes, they brighten.
4. **Report.** Lux, PWM duty, power, energy used and saved, cost and CO₂ are sent to Blynk and shown on the web dashboard every 2 seconds.

## Features

- **Steady light, not flicker.** The loop holds 500 lux and shows the error in lux on the dashboard (green within ±50).
- **Live dashboard.** `/live` reads the device through the Blynk HTTP API.
- **Sandbox and ROI calculator.** Estimate savings, payback and five year ROI, explained below.
- **Installable web app (PWA)** with a 3D room model.

<p align="center">
  <img src="public/dashboard.png" alt="LumiGreen dashboard" width="49%">
  <img src="public/pipe-diagram.png" alt="Light pipe diagram" width="49%">
</p>

## What the field test page reports

The `/live` page shows a summary of four units tested at KMUTT over 90 days:

| Reported | Value |
|---|---|
| Average light level | 487 lux, against a 500 lux target |
| Time within 10% of the target | 94.3% |
| Average LED drive | 38% PWM |
| Running time | 1,040 hours (65 days of 16 hours) |
| Energy saved | 427 kWh against a 120 W lamp per unit |

The energy figure equals what the sandbox formula gives for four rooms, so read it as a calculated saving. The raw log behind the averages is not in this repository.

## The savings model

**ROI calculator.** Four sliders, with the arithmetic in one short function:

![The ROI calculator with its default inputs](docs/images/roi.jpg)

| Step | Formula | Default result |
|---|---|---|
| Energy | watts x hours x lamps x 260 working days ÷ 1000 | 1,123 kWh a year |
| Savings | energy x tariff | 5,054 THB a year |
| CO₂ | energy x 0.4857 kg/kWh | 546 kg a year |
| Payback | 11,000 THB ÷ savings | 2.2 years |

Defaults: 30 lamps of 12 W, 12 hours a day, 4.5 THB per kWh.

**Sandbox.** A 3D test room of 16 m² with a slider for the sun. As the sun moves, the light pipe share changes and the LED takes over.

![The sandbox page with the 3D room and the comparison panel](docs/images/sandbox.jpg)

It compares a 120 W lamp with a 30 W LED plus the pipe, for 65 days of 16 hours: 125 kWh against 18 kWh. The pipe is assumed to cut LED use by 42%.

## Quickstart

```bash
npm install
echo "NEXT_PUBLIC_BLYNK_TOKEN=<your device token>" > .env.local
npm run dev        # http://localhost:3000, live data at /live
```

The dashboard reads these Blynk virtual pins: V1 lux, V2 PWM, V3 current, V4 power, V5 energy, V7 energy saved, V8 cost, V9 saved baht, V6 error, V10 setpoint, V11 CO₂, V12 CO₂ saved.

## Repository layout

```
src/app/            pages: home, /live, /sandbox
src/components/     dashboard, ROI calculator, product sections
public/             images, demo video, PWA icons, 3D room model
```

## Limitations and next steps

- The ROI calculator assumes LumiGreen replaces all of the lighting energy, and that one 11,000 THB unit covers every lamp entered. Thirty lamps would need more than one pipe, so real payback is longer.
- Most of the sandbox saving comes from swapping a 120 W lamp for a 30 W LED. The LED alone would use 31 kWh, so the pipe itself accounts for the last 13 kWh.
- The two pages use different grid factors, 0.4857 and 0.4999 kg/kWh. They should share one.
- When Blynk cannot be reached the live page shows zeros and still says Online.
- The ESP32 firmware is not in this repository yet.
- The Blynk device token is read on the client, so anyone who loads `/live` can see it. A small server route that proxies Blynk would keep it private.
- An LDR is a rough lux sensor. A calibrated sensor such as a BH1750 would make the 500 lux setpoint mean the same thing in every room.

## Credits

Built by Teerathap Yaisungnoen at KMUTT.

## License

No license file yet. All rights reserved until one is added.
