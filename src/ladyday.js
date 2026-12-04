/**
 * The year of a date written in the old style, where the year began on 25 March, Lady Day, as in England and its
 * colonies before 1752, given as the year beginning on 1 January: 30 January 1629, old style, is in 1630.
 *
 * - A date from 1 January to 24 March belongs to the next year; any other keeps its year.
 * - The date is `{ year, month, day }` of the Julian calendar, three whole numbers, with years from 100 to 9999; in it
 *   every fourth year is a leap year.
 * - A date the Julian calendar does not have is null.
 *
 * @param {{ year: number, month: number, day: number }} date
 * @returns {number | null}
 */
export function newStyleYear(date) {
  throw new Error('not done yet');
}
