// The tests of newStyleYear, case by case, as its comment in src/ladyday.js says.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { newStyleYear } from '../../src/ladyday.js';

const CASES = [
  [[{"year":1629,"month":1,"day":30}], 1630],
  [[{"year":1629,"month":3,"day":24}], 1630],
  [[{"year":1629,"month":3,"day":25}], 1629],
  [[{"year":1629,"month":12,"day":31}], 1629],
  [[{"year":1629,"month":2,"day":30}], null],
];

for (const [args, want] of CASES)
  test(`newStyleYear(${args.map((a) => JSON.stringify(a)).join(', ')}) is ${JSON.stringify(want)}`, () =>
    assert.deepEqual(newStyleYear(...args), want),
  );
