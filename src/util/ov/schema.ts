import { z } from 'zod';

/*
 * Only what the screen shows. The API sends much more, and drops or adds fields without notice:
 * requiring one that nothing uses would blank the busses for no reason.
 */
const PassSchema = z.object({
  LinePublicNumber: z.string(),
  DestinationName50: z.string(),
  ExpectedArrivalTime: z.string(),
  ExpectedDepartureTime: z.string(),
});

const TimingPointSchema = z.object({
  Passes: z.record(z.string(), PassSchema),
});

export const OVDataSchema = z.record(z.string(), TimingPointSchema);

export type Pass = z.infer<typeof PassSchema>;
export type TimingPoint = z.infer<typeof TimingPointSchema>;
