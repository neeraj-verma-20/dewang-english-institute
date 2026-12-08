/** Next Monday strictly after today's calendar date in the institute's timezone. */
export function nextBatchMonday(now: Date): Date {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit",
  }).formatToParts(now);
  const value = (type: string) => Number(parts.find((part) => part.type === type)?.value);
  const today = new Date(Date.UTC(value("year"), value("month") - 1, value("day")));
  const daysUntilMonday = (8 - today.getUTCDay()) % 7 || 7;
  today.setUTCDate(today.getUTCDate() + daysUntilMonday);
  return today;
}

export function formatBatchMonday(date: Date): string {
  return new Intl.DateTimeFormat("en-IN", {
    timeZone: "UTC", weekday: "long", day: "numeric", month: "long", year: "numeric",
  }).format(date);
}

/** The same date as 14/12/2026. */
export function formatBatchDateShort(date: Date): string {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "UTC", day: "2-digit", month: "2-digit", year: "numeric",
  }).format(date);
}