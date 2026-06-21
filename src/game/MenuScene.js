import Phaser from "phaser";

export default class MenuScene extends Phaser.Scene {

  constructor() {
    super("MenuScene");
  }

  create() {

    this.cameras.main.setBackgroundColor("#111827");

    this.add.text(
      500,
      200,
      "LIGHTKEEPER",
      {
        fontSize: "64px",
        color: "#ffffff"
      }
    ).setOrigin(0.5);

    const startBtn =
      this.add.text(
        500,
        350,
        "START GAME",
        {
          fontSize: "32px",
          backgroundColor:"#22c55e",
          padding:10
        }
      )
      .setOrigin(0.5)
      .setInteractive();

    startBtn.on("pointerdown",()=>{

      this.scene.start("MainScene");

    });

  }

}