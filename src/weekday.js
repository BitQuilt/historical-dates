/**
 * The day of the week of a date, in English with a capital: `Monday` to `Sunday`.
 *
 * - The date is `{ year, month, day }`, three whole numbers, with years from 100 to 9999, in the Gregorian calendar,
 *   or in the Julian calendar where `calendar` is `'julian'`. The Gregorian rules are carried back before 1582 where
 *   needed.
 * - A date the calendar does not have, a year outside 100 to 9999, or a calendar other than `'gregorian'` and
 *   `'julian'` is null.
 *
 * @param {{ year: number, month: number, day: number }} date
 * @param {'gregorian' | 'julian'} [calendar]
 * @returns {string | null}
 */
export function weekday(date, calendar = 'gregorian') {
  throw new Error('not done yet');
}
