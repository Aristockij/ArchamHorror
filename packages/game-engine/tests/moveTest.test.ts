import { expect, describe, it, beforeEach, afterEach } from "vitest";
import { Player } from "../src/Player.ts";
import { SimpleMap } from "../src/map.ts";

describe("moveTest", () => {
  let map = SimpleMap();
  let playerState = Player();

  beforeEach(() => {
    playerState = Player();
    playerState.playerState.isActive = true;
  });

  it("Успешное перемещение в соседнюю локацию.", () => {
    playerState.movePlayer("B", map);
    expect(playerState.playerState.mapPosition).toBe("B");
  });

  it("Попытка перемещения в несоседнюю локацию.", () => {
    expect(() => playerState.movePlayer("D", map)).toThrow("Invalid move");
  });

  it("Попытка перемещения в несуществующую локацию.", () => {
    expect(() => playerState.movePlayer("W", map)).toThrow(
      "direction not found in map",
    );
  });

  it("Попытка перемещения при отсутствии шагов.", () => {
    expect(() => {
      playerState.playerState.maxSteps = 0;
      playerState.movePlayer("B", map);
    }).toThrow("Invalid move");
  });

  it("Сохранение позиции и количества шагов после запрещённого действия.", () => {
    expect(() => playerState.movePlayer("W", map)).toThrow(
      "direction not found in map",
    );
    expect(playerState.playerState.mapPosition).toBe("A");
    expect(playerState.playerState.maxSteps).toBe(2);
  });
});
