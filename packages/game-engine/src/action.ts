import { gameEngine } from "./index.ts";

const actions = () => {
  const { movePlayer, endTurn } = gameEngine();

  movePlayer(0, "C");
  endTurn(0);
};

actions();
