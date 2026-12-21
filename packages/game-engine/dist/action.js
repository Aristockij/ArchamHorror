import { gameEngine } from "./index.js";
import { SimpleMap } from "./map.js";
const map = SimpleMap();
const actions = () => {
    const { gameState, movePlayer, endTurn } = gameEngine();
    console.log("gameState: ", gameState);
    movePlayer(0, "C");
    endTurn(0, gameState.playersState[0]);
    console.log("gameState: ", gameState);
};
actions();
//# sourceMappingURL=action.js.map