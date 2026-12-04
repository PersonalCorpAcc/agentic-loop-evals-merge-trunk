import assert from "node:assert/strict";
import { test } from "node:test";

import { UNITS } from "../src/duration.mjs";

test("the unit table is exported and frozen", () => {
  assert.equal(UNITS.h, 3_600_000);
  assert.ok(Object.isFrozen(UNITS));
});
