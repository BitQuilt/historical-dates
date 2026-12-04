// The tests of gregorianToJulian, case by case, as its comment in src/gregorian.js says.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { gregorianToJulian } from '../../src/gregorian.js';

const CASES = [
  [[{"year":1582,"month":10,"day":15}], {"year":1582,"month":10,"day":5}],
  [[{"year":1752,"month":9,"day":14}], {"year":1752,"month":9,"day":3}],
  [[{"year":1917,"month":11,"day":7}], {"year":1917,"month":10,"day":25}],
  [[{"year":2000,"month":2,"day":29}], {"year":2000,"month":2,"day":16}],
  [[{"year":1900,"month":2,"day":29}], null],
];

for (const [args, want] of CASES)
  test(`gregorianToJulian(${args.map((a) => JSON.stringify(a)).join(', ')}) is ${JSON.stringify(want)}`, () =>
    assert.deepEqual(gregorianToJulian(...args), want),
  );
