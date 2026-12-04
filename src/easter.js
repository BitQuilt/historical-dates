/**
 * The date of Easter Sunday in a year, as `{ month, day }`.
 *
 * - By the Gregorian rules, the calendar's own reckoning of the full moon and the equinox, for years from 1583 to 9999.
 * - With `calendar` `'julian'`, by the Julian rules, and as a date of the Julian calendar, for years from 326, the year
 *   after the Council of Nicaea, to 9999.
 * - A year outside those, a year that is not a whole number, or a calendar other than `'gregorian'` and `'julian'` is
 *   null.
 *
 * @param {number} year
 * @param {'gregorian' | 'julian'} [calendar]
 * @returns {{ month: number, day: number } | null}
 */
export function easter(year, calendar = 'gregorian') {
  throw new Error('not done yet');
}
