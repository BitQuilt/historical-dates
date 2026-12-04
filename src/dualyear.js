/**
 * The year a double-dated year names, as records wrote a date between 1 January and 24 March before 1752: `1629/30` is
 * 1630, the year counted from 1 January.
 *
 * - The two parts are separated by a slash or a hyphen, with spaces allowed around them and around the whole.
 * - The first part is a year of three or four digits. The second is the next year, in full or by its last one or two
 *   digits: `1629/30`, `1629/1630`, `1699/00` and `1699/0` all name the next year.
 * - A single year of three or four digits is itself.
 * - Anything else is null, a second part that is not the next year among them.
 *
 * @param {string} text
 * @returns {number | null}
 */
export function dualYear(text) {
  throw new Error('not done yet');
}
