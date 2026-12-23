export const Player = () => {
    const playerState = {
        mapPosition: "A",
        maxSteps: 2,
        actionsRemaining: 2,
    };
    const getPath = (map, startPosition, endPosition) => {
        const queue = [{ node: startPosition, path: [startPosition] }];
        const visited = {};
        while (queue.length > 0) {
            const { node, path } = queue.shift();
            if (visited[node]) {
                continue;
            }
            console.log("node: ", node, path);
            visited[node] = true;
            if (node === endPosition) {
                return path;
            }
            for (const neighbor of map[node]) {
                if (!visited[neighbor]) {
                    queue.push({ node: neighbor, path: [...path, neighbor] });
                }
            }
        }
        return null;
    };
    const movePlayer = (direction, mapState) => {
        let startPos = mapState[playerState.mapPosition];
        if (!mapState[direction]) {
            throw new Error("direction not found in map");
        }
        if (playerState.maxSteps > 0 &&
            playerState.actionsRemaining > 0) {
            const result = getPath(mapState, "A", direction);
            console.log("result: ", result);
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