/**
 * A date of the Julian calendar to the same day in the Gregorian calendar, its rules carried back before 1582 where
 * needed: `{ year: 1752, month: 9, day: 3 }` is `{ year: 1752, month: 9, day: 14 }`, the day Britain changed calendars.
 *
 * - A date is `{ year, month, day }`, three whole numbers, with years from 100 to 9999.
 * - In the Julian calendar every fourth year is a leap year, 1700 and 1900 among them.
 * - A date the Julian calendar does not have is null: a month outside 1 to 12, a day past the month's end, or a year
 *   outside 100 to 9999.
 *
 * @param {{ year: number, month: number, day: number }} date
 * @returns {{ year: number, month: number, day: number } | null}
 */
export function julianToGregorian(date) {
  throw new Error('not done yet');
}
