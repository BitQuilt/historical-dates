/**
 * A date of the French Republican calendar to the Gregorian date: 18 Brumaire of year VIII,
 * `{ year: 8, month: 2, day: 18 }`, is `{ year: 1799, month: 11, day: 9 }`.
 *
 * - Year I began on 22 September 1792. The years are I to XIV, written 1 to 14.
 * - Months 1 to 12 (Vendémiaire to Fructidor) have 30 days each. Month 13 is the complementary days at the year's end:
 *   five, or six in years III, VII and XI.
 * - Anything else is null: a year outside 1 to 14, a month outside 1 to 13, a day past the month's end, or a number
 *   that is not whole.
 *
 * @param {{ year: number, month: number, day: number }} date
 * @returns {{ year: number, month: number, day: number } | null}
 */
export function republicanToGregorian(date) {
  throw new Error('not done yet');
}
