import GameControlArea from "../dom/gameControlArea";
import { GAME_MODELS } from "../GAME";

export function updateGameInfo(): void {
  const { bet } = GAME_MODELS;

  const gameControlArea = GameControlArea.getInstance();

  if (gameControlArea) {
    gameControlArea.setBankInfo(bet.betAmount, bet.bankBalance);
  }
}
