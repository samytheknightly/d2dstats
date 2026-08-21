export interface Session {
  duration: number,
  start: Date,
  end: Date,
  doors: number,
  encounters: number,
  closes: number,
  pauses: Array<{ start: Date, end: Date; }>;
}
