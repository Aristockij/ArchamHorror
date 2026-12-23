import { SimpleMap } from "./map.js";
import { Player } from "./Player.js";
export const gameEngine = () => {
    const map = SimpleMap();
    const player1 = Player();
    const player2 = Player();
    const players = [player1, player2];
    const gameState = {
        map,
        activePlayerIndex: 0,
        playersState: [player1.playerState, player2.playerState],
    };
    const getGameState = () => {
        return structuredClone(gameState);
    };
    const nextPlayer = () => {
        gameState.activePlayerIndex++;
        if (gameState.activePlayerIndex >= players.length) {
            gameState.activePlayerIndex = 0;
        }
        return gameState.activePlayerIndex;
    };
    const actionPlayer = (playerIndex, fn) => {
        if (gameState.playersState[playerIndex] &&
            gameState.activePlayerIndex === playerIndex) {
            fn(players[playerIndex]);
        }
        else {
            throw new Error("Player not found");
        }
    };
    const movePlayer = (playerIndex, direction) => {
        actionPlayer(playerIndex, (player) => player.movePlayer(direction, map));
    };
    const endTurn = (playerIndex) => {
        actionPlayer(playerIndex, (player) => player.endOfRound(() => nextPlayer()));
    };
    return { movePlayer, endTurn, getGameState };
};
gameEngine();
//# sourceMappingURL=index.js.map