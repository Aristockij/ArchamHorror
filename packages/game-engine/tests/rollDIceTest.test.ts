import { expect, describe, it, beforeEach, afterEach } from "vitest";
import { rollDice } from "../src/actions/rollDice.ts";

describe("rollDice", () => {
  it("получаем данные о броске в диапазоне от 1 до 6", () => {
    const dice = rollDice(1);
    expect(dice[0]).toBeGreaterThan(0);
    expect(dice[0]).toBeLessThan(7);
  });
});
