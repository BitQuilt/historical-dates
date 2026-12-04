// The tests of dualYear, case by case, as its comment in src/dualyear.js says.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { dualYear } from '../../src/dualyear.js';

const CASES = [
  [["1629/30"], 1630],
  [["1629/1630"], 1630],
  [["1629-30"], 1630],
  [["1699/00"], 1700],
  [["1629"], 1629],
  [["1629/31"], null],
  [["abc"], null],
];

for (const [args, want] of CASES)
  test(`dualYear(${args.map((a) => JSON.stringify(a)).join(', ')}) is ${JSON.stringify(want)}`, () =>
    assert.deepEqual(dualYear(...args), want),
  );
