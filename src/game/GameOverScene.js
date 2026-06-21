import Phaser from "phaser";

export default class GameOverScene extends Phaser.Scene {

  constructor() {
    super("GameOverScene");
  }

  init(data){

    this.finalScore =
      data.score || 0;

  }

  create(){

    this.cameras.main.setBackgroundColor("#000000");

    this.add.text(
      500,
      250,
      "GAME OVER",
      {
        fontSize:"60px",
        color:"#ff0000"
      }
    ).setOrigin(0.5);

    this.add.text(
      500,
      330,
      `Score: ${this.finalScore}`,
      {
        fontSize:"30px",
        color:"#ffffff"
      }
    ).setOrigin(0.5);

    this.input.once(
      "pointerdown",
      ()=>{
        this.scene.start("MenuScene");
      }
    );

  }

}