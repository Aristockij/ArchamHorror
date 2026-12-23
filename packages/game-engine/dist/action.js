import { gameEngine } from "./index.js";
const actions = () => {
    const { movePlayer, endTurn } = gameEngine();
    movePlayer(0, "D");
    endTurn(0);
};
actions();
//# sourceMappingURL=action.js.map