/**
 * A Roman numeral as a whole number, as dates in old records write them.
 *
 * - Upper or lower case, and spaces around it, are all the same: `MDCXXIX`, `mdcxxix` and ` mdcxxix ` are 1629.
 * - The subtractive forms (IV, IX, XL, XC, CD, CM) and the additive ones (IIII, VIIII, XXXX, LXXXX, CCCC, DCCCC) both
 *   count: `IIII` is 4 and `MDCCCCXVIII` is 1918.
 * - At most four of a letter in a row, and at most four M, so the largest is 4999.
 * - The last i may be written j, as in `xiiij` for 14, and only the last.
 * - Anything else is null: an empty string, a letter that is no numeral, or numerals out of order such as `IC` or
 *   `VV`.
 *
 * @param {string} numeral
 * @returns {number | null}
 */
export function romanToInt(numeral) {
  throw new Error('not done yet');
}
