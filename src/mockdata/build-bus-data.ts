import { Pass, TimingPoint } from '../util/ov/schema';

const pad = (value: number) => String(value).padStart(2, '0');

/** Local time without a timezone, which is how the bus API reports its times */
const localIso = (date: Date) =>
  `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}` +
  `T${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;

function buildPass(departure: Date): Pass {
  const time = localIso(departure);
  return {
    LinePublicNumber: '4',
    DestinationName50: 'Roden',
    ExpectedArrivalTime: time,
    ExpectedDepartureTime: time,
  };
}

/** A bus at :24 and :53 past every hour from 05:24 until 00:53, so nights show the next morning's bus */
export function buildBusData(at: number): TimingPoint {
  const now = new Date(at);
  const passes: TimingPoint['Passes'] = {};

  for (let dayOffset = 0; dayOffset < 2; dayOffset++) {
    for (let hour = 5; hour <= 24; hour++) {
      for (const minute of [24, 53]) {
        if (hour === 24 && minute > 53) continue;
        const departure = new Date(
          now.getFullYear(),
          now.getMonth(),
          now.getDate() + dayOffset,
          hour,
          minute,
        );
        if (departure.getTime() <= at || Object.keys(passes).length >= 4) continue;
        passes[`mockdata_${localIso(departure)}`] = buildPass(departure);
      }
    }
  }

  return { Passes: passes };
}
