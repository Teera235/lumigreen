import assert from "node:assert/strict";
import { test } from "node:test";
import { DT, SETPOINT, clearSky, settled, step } from "./control.ts";
import { TEST_SETUP, savings } from "./savings.ts";

test("daylight is zero at night and peaks at noon", () => {
  assert.equal(clearSky(5), 0);
  assert.equal(clearSky(18), 0);
  assert.ok(clearSky(12) > clearSky(9));
});

test("the loop returns to 500 lux after a cloud arrives", () => {
  let s = settled(9);
  let lowest = s.total;
  for (let t = 0; t < 12; t += DT) {
    s = step(s, 9, true);
    lowest = Math.min(lowest, s.total);
  }
  assert.ok(lowest > 350, `dipped to ${lowest}`);
  assert.ok(Math.abs(s.total - SETPOINT) < 5, `ended at ${s.total}`);
});

test("the integral does not wind up when the sun alone is too bright", () => {
  let s = settled(12);
  for (let t = 0; t < 60; t += DT) s = step(s, 12, false);
  assert.equal(s.integral, 0);
  for (let t = 0; t < 12; t += DT) s = step(s, 12, true);
  assert.ok(Math.abs(s.total - SETPOINT) < 5);
});

test("one set matches the figures in the field report", () => {
  const r = savings(TEST_SETUP);
  assert.equal(Math.round(r.baht), 1793);
  assert.equal(Math.round(r.payback! * 10) / 10, 6.1);
  // 65 days of 4 sets
  const kwh = (r.fromLed + r.fromPipe) * (65 / 260) * 4;
  assert.equal(Math.round(kwh), 427);
});

test("no saving means no payback", () => {
  assert.equal(savings({ ...TEST_SETUP, oldWatts: 10, pipeShare: 0, ledWatts: 10 }).payback, null);
});
