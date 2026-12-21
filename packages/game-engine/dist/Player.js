export const Player = () => {
    const playerState = {
        mapPosition: "A",
        maxSteps: 2,
    };
    const movePlayer = (direction, mapState) => {
        let startPos = mapState[playerState.mapPosition];
        if (!mapState[direction]) {
            throw new Error("direction not found in map");
        }
        if (Array.isArray(startPos) &&
            startPos.includes(direction) &&
            playerState.maxSteps > 0) {
            playerState.mapPosition = direction;
            playerState.maxSteps--;
        }
        else {
            throw new Error("Invalid move");
        }
    };
    const endOfRound = (fn) => {
        playerState.maxSteps = 2;
        fn();
    };
    return { playerState, movePlayer, endOfRound };
};
//# sourceMappingURL=Player.js.map