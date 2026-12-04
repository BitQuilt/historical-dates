// The tests of julianToGregorian, case by case, as its comment in src/julian.js says.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { julianToGregorian } from '../../src/julian.js';

const CASES = [
  [[{"year":1582,"month":10,"day":5}], {"year":1582,"month":10,"day":15}],
  [[{"year":1752,"month":9,"day":3}], {"year":1752,"month":9,"day":14}],
  [[{"year":1917,"month":10,"day":25}], {"year":1917,"month":11,"day":7}],
  [[{"year":1700,"month":2,"day":29}], {"year":1700,"month":3,"day":11}],
  [[{"year":1700,"month":2,"day":30}], null],
  [[{"year":1900,"month":13,"day":1}], null],
];

for (const [args, want] of CASES)
  test(`julianToGregorian(${args.map((a) => JSON.stringify(a)).join(', ')}) is ${JSON.stringify(want)}`, () =>
    assert.deepEqual(julianToGregorian(...args), want),
  );
