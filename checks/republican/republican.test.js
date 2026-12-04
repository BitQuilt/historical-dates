// The tests of republicanToGregorian, case by case, as its comment in src/republican.js says.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { republicanToGregorian } from '../../src/republican.js';

const CASES = [
  [[{"year":1,"month":1,"day":1}], {"year":1792,"month":9,"day":22}],
  [[{"year":8,"month":2,"day":18}], {"year":1799,"month":11,"day":9}],
  [[{"year":2,"month":11,"day":9}], {"year":1794,"month":7,"day":27}],
  [[{"year":14,"month":1,"day":1}], {"year":1805,"month":9,"day":23}],
  [[{"year":3,"month":13,"day":6}], {"year":1795,"month":9,"day":22}],
  [[{"year":4,"month":13,"day":6}], null],
  [[{"year":15,"month":1,"day":1}], null],
];

for (const [args, want] of CASES)
  test(`republicanToGregorian(${args.map((a) => JSON.stringify(a)).join(', ')}) is ${JSON.stringify(want)}`, () =>
    assert.deepEqual(republicanToGregorian(...args), want),
  );
