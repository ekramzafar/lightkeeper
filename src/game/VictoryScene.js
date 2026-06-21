import Phaser from "phaser";

export default class VictoryScene extends Phaser.Scene {

  constructor(){
    super("VictoryScene");
  }

  init(data){

    this.finalScore =
      data.score || 0;

  }

  create(){

    this.cameras.main.setBackgroundColor("#0f172a");

    this.add.text(
      500,
      250,
      "YOU SAVED THE LIGHT",
      {
        fontSize:"48px",
        color:"#ffff00"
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

  }

}