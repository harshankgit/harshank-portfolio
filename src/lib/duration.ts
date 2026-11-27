/**
 * Live duration math.
 *
 * Every tenure and "years of experience" figure on the site is DERIVED from a
 * start month — nothing is hardcoded. When the calendar rolls over to a new
 * month, the numbers increase on their own with no code change and no redeploy
 * (the client re-computes on mount, so even a statically exported build stays
 * correct).
 *
 * Month strings are always "YYYY-MM".
 */

const MONTH_NAMES = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
] as const;

/**
 * Deterministic reference month used for the prerendered HTML only.
 *
 * Next.js refuses to evaluate `new Date()` during a prerender (the value would
 * be frozen into the static output), so the build renders figures as of this
 * month and the client corrects them to the real current month on mount. Keep
 * it roughly current so visitors with JavaScript disabled see sane numbers.
 */
export const PRERENDER_MONTH = "2026-11";

/** Parse "YYYY-MM" to a local Date pinned at the 1st of that month. */
function parseMonth(value: string): Date {
  const [year, month] = value.split("-").map(Number);
  return new Date(year, month - 1, 1);
}

/**
 * Whole months that have fully elapsed between two months.
 * Used for TOTAL career experience ("3.1 years").
 */
export function elapsedMonths(start: string, end?: string | null): number {
  const from = parseMonth(start);
  const to = end ? parseMonth(end) : new Date();
  const months =
    (to.getFullYear() - from.getFullYear()) * 12 + (to.getMonth() - from.getMonth());
  return Math.max(0, months);
}

/**
 * Inclusive month count — the month you joined counts as month 1.
 * Used for a single role's tenure ("5 mos" at Ethara AI for Jul→Nov).
 */
export function tenureMonths(start: string, end?: string | null): number {
  return elapsedMonths(start, end) + 1;
}

/** 5 -> "5 mos" · 14 -> "1 yr 2 mos" · 36 -> "3 yrs" */
export function formatDuration(totalMonths: number): string {
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;
  const parts: string[] = [];

  if (years > 0) parts.push(`${years} ${years === 1 ? "yr" : "yrs"}`);
  if (months > 0) parts.push(`${months} ${months === 1 ? "mo" : "mos"}`);

  return parts.length > 0 ? parts.join(" ") : "0 mos";
}

/**
 * "years.months" shorthand the way recruiters read it:
 * 37 -> "3.1", 38 -> "3.2", 48 -> "4.0". Rolls over automatically at 12.
 */
export function formatYearsDecimal(totalMonths: number): string {
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;
  return `${years}.${months}`;
}

/** "2026-07" + null -> "Jul 2026 — Present" */
export function formatDateRange(start: string, end?: string | null): string {
  const from = parseMonth(start);
  const label = (d: Date) => `${MONTH_NAMES[d.getMonth()]} ${d.getFullYear()}`;
  return `${label(from)} — ${end ? label(parseMonth(end)) : "Present"}`;
}
