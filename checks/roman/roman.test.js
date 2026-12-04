// The tests of romanToInt, case by case, as its comment in src/roman.js says.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { romanToInt } from '../../src/roman.js';

const CASES = [
  [["MDCXXIX"], 1629],
  [["mdcxxix"], 1629],
  [[" MCMXVIII "], 1918],
  [["xiiij"], 14],
  [["IIII"], 4],
  [["MDCCCCXVIII"], 1918],
  [[""], null],
  [["ABC"], null],
  [["IC"], null],
  [["VV"], null],
];

for (const [args, want] of CASES)
  test(`romanToInt(${args.map((a) => JSON.stringify(a)).join(', ')}) is ${JSON.stringify(want)}`, () =>
    assert.deepEqual(romanToInt(...args), want),
  );
