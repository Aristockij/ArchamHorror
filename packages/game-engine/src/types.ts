export interface SimpleMapType {
  [key: string]: string[];
}
export interface PlayerType {
  playerState: {
    mapPosition: string;
    maxSteps: number;
  };
  movePlayer: (direction: string, map: SimpleMapType) => void;
  endOfRound: (fn: () => void) => void;
}
