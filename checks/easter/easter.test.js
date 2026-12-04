// The tests of easter, case by case, as its comment in src/easter.js says.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { easter } from '../../src/easter.js';

const CASES = [
  [[2024], {"month":3,"day":31}],
  [[2025], {"month":4,"day":20}],
  [[1818], {"month":3,"day":22}],
  [[2038], {"month":4,"day":25}],
  [[2000], {"month":4,"day":23}],
  [[2024,"julian"], {"month":4,"day":22}],
  [[1582], null],
];

for (const [args, want] of CASES)
  test(`easter(${args.map((a) => JSON.stringify(a)).join(', ')}) is ${JSON.stringify(want)}`, () =>
    assert.deepEqual(easter(...args), want),
  );
