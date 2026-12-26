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
- **Sandbox and ROI calculator.** Estimate savings, payback and five year ROI from the number of lamps, wattage, hours and tariff. CO₂ uses 0.4857 kg/kWh.
- **Installable web app (PWA)** with a 3D room model.

<p align="center">
  <img src="public/dashboard.png" alt="LumiGreen dashboard" width="49%">
  <img src="public/pipe-diagram.png" alt="Light pipe diagram" width="49%">
</p>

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

- The ESP32 firmware is not in this repository yet.
- The Blynk device token is read on the client, so anyone who loads `/live` can see it. A small server route that proxies Blynk would keep it private.
- An LDR is a rough lux sensor. A calibrated sensor such as a BH1750 would make the 500 lux setpoint mean the same thing in every room.

## Credits

Built by Teerathap Yaisungnoen at KMUTT.

## License

No license file yet. All rights reserved until one is added.
