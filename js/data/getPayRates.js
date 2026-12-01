// Company pay rates, the same for every driver, from the pay stub (Earnings, units x rate).
// activity: per tap, except timed codes (BD, WT, TR) which are per hour.
export function getPayRates() {
  return {
    mile: 0.6415, // MILEAGE, per load mile
    weekendMileBonus: 0.07, // WE MILEAGE, extra per load mile on Saturday and Sunday
    activity: {
      AR: 12.75, // ARRIVE
      AD: 12.75, // ARRIVE DROP
      HK: 10, // HOOK
      LL: 12.75, // LIVE LOAD
      LO: 42, // LAYOVER
      LU: 12.75, // LIVE UNLOAD
      SD: 12.75, // STOP DROP
      ST: 12.75, // STOP
      BD: 17, // UNSCHED TIME, per hour
      WT: 17, // UNSCHED TIME, per hour
      TR: 26.532, // TRAINING, per hour
    },
  };
}
