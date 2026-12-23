export const SimpleMap = () => {
    const mapState = {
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
//# sourceMappingURL=map.js.map