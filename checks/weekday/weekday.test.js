// The tests of weekday, case by case, as its comment in src/weekday.js says.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { weekday } from '../../src/weekday.js';

const CASES = [
  [[{"year":1752,"month":9,"day":14},"gregorian"], "Thursday"],
  [[{"year":1752,"month":9,"day":2},"julian"], "Wednesday"],
  [[{"year":1918,"month":11,"day":11},"gregorian"], "Monday"],
  [[{"year":1969,"month":7,"day":20},"gregorian"], "Sunday"],
  [[{"year":1066,"month":10,"day":14},"julian"], "Saturday"],
  [[{"year":1900,"month":2,"day":29},"gregorian"], null],
  [[{"year":1900,"month":1,"day":1},"mayan"], null],
];

for (const [args, want] of CASES)
  test(`weekday(${args.map((a) => JSON.stringify(a)).join(', ')}) is ${JSON.stringify(want)}`, () =>
    assert.deepEqual(weekday(...args), want),
  );
