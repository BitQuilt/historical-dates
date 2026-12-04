/**
 * A date of the Gregorian calendar, its rules carried back before 1582 where needed, to the same day in the Julian
 * calendar: `{ year: 1917, month: 11, day: 7 }` is `{ year: 1917, month: 10, day: 25 }`.
 *
 * - A date is `{ year, month, day }`, three whole numbers, with years from 100 to 9999.
 * - In the Gregorian calendar a year divisible by 4 is a leap year, except one divisible by 100 and not by 400: 2000
 *   is a leap year and 1900 is not.
 * - A date the Gregorian calendar does not have is null: a month outside 1 to 12, a day past the month's end, a number
 *   that is not whole, or a year outside 100 to 9999.
 *
 * @param {{ year: number, month: number, day: number }} date
 * @returns {{ year: number, month: number, day: number } | null}
 */
export function gregorianToJulian(date) {
  throw new Error('not done yet');
}
