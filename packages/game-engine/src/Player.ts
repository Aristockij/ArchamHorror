import { Investigator } from "./Investigator.ts";
import { InvestigatorType } from "./types.ts";

export const Player = () => {
  const playerState = {
    actionsRemaining: 2,
    actionsStory: new Set<string>(),
  };
  let investigator: InvestigatorType | null = null;

  const assignInvestigator = (name: string, mapInit: string) => {
    investigator = Investigator(name, mapInit);
  };

  const endOfTurn = (fn: () => void) => {
    // investigator.investigatorState.maxSteps = 2;
    playerState.actionsRemaining = 2;
    playerState.actionsStory.clear();
    fn();
  };

  return {
    playerState,
    endOfTurn,
    assignInvestigator,
    get investigator() {
      return investigator;
    },
  };
};
