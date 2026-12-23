const getPath = (
  map: Record<string, string[]>,
  startPosition: string,
  endPosition: string,
) => {
  const queue = [{ node: startPosition, path: [startPosition] }];
  const visited: Record<string, boolean> = {};

  while (queue.length > 0) {
    const { node, path } = queue.shift() as { node: string; path: string[] };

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
export default getPath;
