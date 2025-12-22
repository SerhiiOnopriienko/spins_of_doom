import { State } from "../State";
import { GAME, gameConfig } from "../../GAME";
import { GameState } from "./StateDefinitions";
import { TimeDelay } from "../blocks/debug/TimeDelay";
import { updateGameInfo } from "../../utils/GameInfoHelper";

export class BonusState extends State {
  setupEvents(): void {
    console.log("🪙---------------------BonusState----------------------🪙");
    GAME.events.gameInfo.add(updateGameInfo.bind(this));
  }

  modelChanges(): void {
    this._determineBonus();
    GAME.events.gameInfo.dispatch();
  }

  setupBlocks(): void {
    this.blocks = [new TimeDelay("time delay block")];
  }

  removeEvents(): void {
    GAME.events.gameInfo.removeAll();
  }

  exitState(): void {
    GAME.states[GameState.GAME_READY].enterState();
  }

  // -------------------------------------------------------------------------//

  private _determineBonus(): void {
    if (Math.random() * 0.25) {
      console.log(
        this.models.bet.bankBalance,
        " + ",
        this.models.bet.betAmount,
        "  x 4 = ",
        this.models.bet.betAmount * 4
      );
      this.models.bet.bankBalance += this.models.bet.betAmount * 4;
      console.log(this.models.bet.bankBalance);
      console.log("is a bonus win!!!");
    }
  }
}
