import { gameEngine } from "../index.ts";

const move = () => {
  const { movePlayer, endTurn } = gameEngine();

  movePlayer(0, "D");

  endTurn(0);
};

move();
