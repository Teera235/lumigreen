export interface SavingsInput {
  oldWatts: number; // lamp being replaced
  ledWatts: number; // LED fitted in the pipe
  pipeShare: number; // part of LED energy the daylight replaces, 0 to 1
  hours: number; // hours per day
  days: number; // days per year
  tariff: number; // THB per kWh
  cost: number; // THB per set
}

export interface Savings {
  oldKwh: number;
  newKwh: number;
  fromLed: number; // kWh saved by changing the lamp alone
  fromPipe: number; // extra kWh saved by daylight
  baht: number;
  co2: number; // kg
  payback: number | null; // years
}

export const GRID_FACTOR = 0.4999; // kg CO2 per kWh

/** The four sets tested at KMUTT, with the tariff and hours used in that report. */
export const TEST_SETUP: SavingsInput = {
  oldWatts: 120,
  ledWatts: 30,
  pipeShare: 0.42,
  hours: 16,
  days: 260,
  tariff: 4.2,
  cost: 11000,
};

/** Yearly result for one set. */
export function savings(i: SavingsInput): Savings {
  const h = (i.hours * i.days) / 1000;
  const oldKwh = i.oldWatts * h;
  const ledOnly = i.ledWatts * h;
  const newKwh = ledOnly * (1 - i.pipeShare);
  const saved = oldKwh - newKwh;
  const baht = saved * i.tariff;
  return {
    oldKwh,
    newKwh,
    fromLed: oldKwh - ledOnly,
    fromPipe: ledOnly - newKwh,
    baht,
    co2: saved * GRID_FACTOR,
    payback: baht > 0 ? i.cost / baht : null,
  };
}
