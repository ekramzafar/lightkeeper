import { useEffect } from "react";
import Phaser from "phaser";
import MainScene from "./MainScene";
import MenuScene from "./MenuScene";
import GameOverScene from "./GameOverScene";
import VictoryScene from "./VictoryScene";

export default function Game() {
  useEffect(() => {
    const game = new Phaser.Game({
      type: Phaser.AUTO,
      width: 1000,
      height: 700,
      parent: "game-container",
      physics: {
        default: "arcade",
        arcade: {
          debug: false,
        },
      },
      scene:[
        MenuScene,
        MainScene,
        GameOverScene,
        VictoryScene
      ]
    });

    return () => game.destroy(true);
  }, []);

  return <div id="game-container"></div>;
}