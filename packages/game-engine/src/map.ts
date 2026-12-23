export const SimpleMap = () => {
  const mapState: Record<string, string[]> = {
    A: ["B", "C"],
    B: ["D", "F", "A"],
    D: ["G", "B"],
    G: ["E", "D"],
    E: ["C", "G"],
    C: ["A", "E"],
    F: ["B"],
  };

  return mapState;
};
