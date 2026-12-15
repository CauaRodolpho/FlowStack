import test from "node:test";
import assert from "node:assert/strict";
import { nextCircuitPoint } from "../src/lib/energy-path.ts";
test("circuit segments stay in bounds and every turn is orthogonal", () => {
  let point = { x: 500, y: 350 },
    previous = { x: 0, y: 0 };
  for (let index = 0; index < 500; index++) {
    const next = nextCircuitPoint(point, index % 2 === 0, 1000, 700);
    const vector = { x: next.x - point.x, y: next.y - point.y };
    assert.ok((vector.x === 0) !== (vector.y === 0));
    assert.ok(vector.x * previous.x + vector.y * previous.y === 0);
    assert.ok(next.x >= 18 && next.x <= 982 && next.y >= 18 && next.y <= 682);
    previous = vector;
    point = next;
  }
});
