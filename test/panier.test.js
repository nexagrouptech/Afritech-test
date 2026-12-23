import test from "node:test";
import assert from "node:assert/strict";
import { prixFinal } from "../src/panier.js";

test("100 $ avec 10 % de remise = 90 $", () => {
  assert.equal(prixFinal(100, 10), 90);
});

test("200 $ avec 10 % de remise = 180 $", () => {
  assert.equal(prixFinal(200, 10), 180);
});

test("50 $ sans remise = 50 $", () => {
  assert.equal(prixFinal(50, 0), 50);
});
