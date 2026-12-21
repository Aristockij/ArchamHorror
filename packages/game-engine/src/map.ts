export const SimpleMap = () => {
  const mapState: Record<string, string[]> = {
    A: ["B", "C"],
    B: ["A", "D", "F"],
    D: ["B", "E"],
    C: ["A", "E"],
    E: ["D", "C"],
    F: ["B"],
  };

  return mapState;
};
