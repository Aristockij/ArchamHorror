import { expect, describe, it, beforeEach, afterEach } from "vitest";
import { countSuccesses } from "../src/actions/countSuccesses.ts";

describe("countSuccesses", () => {
  it("получаем количество успехов", () => {
    const countDice = [1, 2, 3, 4, 5, 6];
    const successes = countSuccesses(countDice);
    expect(successes).toBe(2);
  });
});
