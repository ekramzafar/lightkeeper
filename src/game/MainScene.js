import Phaser from "phaser";

export default class MainScene extends Phaser.Scene {
    constructor() {
        super("MainScene");
      }

  preload() {

    this.load.image("player", "/player.png");
    this.load.image("orb", "/orb.png");
    this.load.image("enemy", "/enemy.png");
    this.load.image("background", "/background.png");
    this.load.audio(
        "collect",
        "/collect.wav"
      );
      
      this.load.audio(
        "hit",
        "/hit.wav"
      );
   
    
  }

  create() {
    const bg = this.add.image(
        500,
        350,
        "background"
      );
      
      bg.setScale(
        Math.max(
          1000 / bg.width,
          700 / bg.height
        )
        
      );
      bg.setTint(0x999999);
     bg.setAlpha(0.8);
      
     this.cameras.main.setBackgroundColor("#0f172a");

    this.health = 100;
    this.energy = 100;
    this.score = 0;
    this.darkness = 0;
    this.bossSpawned = false;

    this.player = this.physics.add.sprite(
      500,
      350,
      "player"
      
      
      
    );

    this.player.setDisplaySize(75, 75);
    this.player.setTint(0xffdd55);
    this.player.setCollideWorldBounds(true);
    this.player.setDepth(10);

    this.cursors =
      this.input.keyboard.createCursorKeys();

    this.orbs =
      this.physics.add.group();

    for (let i = 0; i < 20; i++) {

      const orb =
        this.orbs.create(
          Phaser.Math.Between(50, 950),
          Phaser.Math.Between(50, 650),
          "orb"
        );

        orb.setDisplaySize(32, 32);
        orb.setDepth(5);

    }

    this.enemies =
      this.physics.add.group();

    this.time.addEvent({

      delay: 4000,

      loop: true,

      callback: () => {

        let x;
let y;

do {

  x =
    Phaser.Math.Between(
      0,
      1000
    );

  y =
    Phaser.Math.Between(
      0,
      700
    );

} while (

  Phaser.Math.Distance.Between(
    x,
    y,
    this.player.x,
    this.player.y
  ) < 250

);

const enemy =
  this.enemies.create(
    x,
    y,
    "enemy"
  );

        enemy.setDisplaySize(70, 70);
        enemy.setDepth(8);

      }

    });

    this.physics.add.overlap(
      this.player,
      this.orbs,
      this.collectOrb,
      null,
      this
    );

    this.physics.add.overlap(
      this.player,
      this.enemies,
      this.hitEnemy,
      null,
      this
    );
     this.add.rectangle(
        300,
        100,
        560,
        180,
        0x000000,
        0.45
      ).setDepth(90);

      this.healthText = this.add.text(
        20,
        18,
        "❤ Health",
        {
          fontSize: "20px",
          color: "#ffffff"
        }
      );
      
      this.energyText = this.add.text(
        20,
        53,
        "⚡ Energy",
        {
          fontSize: "20px",
          color: "#ffffff"
        }
      );
      
      this.healthBarBg = this.add.rectangle(
        280,
        30,
        250,
        20,
        0x333333
      );
      
      this.healthBar = this.add.rectangle(
        280,
        30,
        250,
        20,
        0x22c55e
      );
      
      this.energyBarBg = this.add.rectangle(
        280,
        65,
        250,
        20,
        0x333333
      );
      
      this.energyBar = this.add.rectangle(
        280,
        65,
        250,
        20,
        0xfacc15
      );
      this.healthBar.setOrigin(0, 0.5);
      this.healthBarBg.setOrigin(0, 0.5);

       this.energyBar.setOrigin(0, 0.5);
        this.energyBarBg.setOrigin(0, 0.5);
     this.scoreText =
      this.add.text(
        20,
        80,
        "Score: 0",
        { color: "#ffffff" }
      );
      
      

    this.darknessText =
      this.add.text(
        20,
        110,
        "Darkness: 0%",
        { color: "#ff5555" }
      );

    this.time.addEvent({

      delay: 1000,

      loop: true,

      callback: () => {

        this.energy--;

      }

    });
    this.darkOverlay = this.add.rectangle(
        500,
        350,
        1000,
        700,
        0x000000
      );
      
      this.darkOverlay.setAlpha(0);
      
      this.darkOverlay.setDepth(1);
      this.healthText.setDepth(100);
      this.energyText.setDepth(100);
      this.scoreText.setDepth(100);
      this.darknessText.setDepth(100);

      this.healthBar.setDepth(100);
      this.energyBar.setDepth(100);

      this.healthBarBg.setDepth(100);
     this.energyBarBg.setDepth(100);
     this.recordShown = false;
    
    }

  collectOrb(player, orb) {
    const flash = this.add.circle(
        orb.x,
        orb.y,
        15,
        0xffff66
      );
      
      this.tweens.add({
      
        targets: flash,
      
        alpha: 0,
      
        scale: 3,
      
        duration: 300,
      
        onComplete: () =>
          flash.destroy()
      
      });
      this.sound.play("collect");
      for(let i=0;i<8;i++){

        const particle =
          this.add.circle(
            orb.x,
            orb.y,
            4,
            0xffff66
          );
      
        this.tweens.add({
      
          targets:particle,
      
          x:
            orb.x +
            Phaser.Math.Between(-50,50),
      
          y:
            orb.y +
            Phaser.Math.Between(-50,50),
      
          alpha:0,
      
          duration:500,
      
          onComplete:()=>{
            particle.destroy();
          }
      
        });
        
      
      }

    orb.setPosition(
      Phaser.Math.Between(50, 950),
      Phaser.Math.Between(50, 650)
    );

    this.score += 10;

    this.energy += 5;

    if (this.energy > 100)
      this.energy = 100;

    this.darkness -= 2;

    if (this.darkness < 0)
      this.darkness = 0;
     

  }

  hitEnemy(player, enemy) {

    enemy.destroy();

    this.health -= 10;

    this.cameras.main.shake(
      150,
      0.01
    );
    this.sound.play("hit");


  }

  update() {

    const speed = 250;

    this.player.setVelocity(0);

    if (this.cursors.left.isDown)
      this.player.setVelocityX(-speed);

    if (this.cursors.right.isDown)
      this.player.setVelocityX(speed);

    if (this.cursors.up.isDown)
      this.player.setVelocityY(-speed);

    if (this.cursors.down.isDown)
      this.player.setVelocityY(speed);

    this.darkness += 0.01;
    if (
        this.darkness >= 80 &&
        !this.bossSpawned
      ) {
      
        this.bossSpawned = true;
      
        const boss =
          this.enemies.create(
            500,
            100,
            "enemy"
          );
      
        boss.setDisplaySize(
          180,
          180
        );
        boss.health = 500;
boss.isBoss = true;
      
      }

      this.enemies.getChildren().forEach(enemy => {

        if (enemy && enemy.active) {
     
           this.physics.moveToObject(
              enemy,
              this.player,
              enemy.isBoss ? 120 : 70
           );
     
        }
     
     });
     
     if (
        this.score >= 500 &&
        !this.recordShown
      ) {
      
        this.recordShown = true;
      
        const banner = this.add.text(
          500,
          150,
          "🏆 NEW RECORD!\nYOU SAVED THE LIGHT!",
          {
            fontSize: "36px",
            color: "#ffff00",
            align: "center",
            backgroundColor: "#000000",
            padding: {
              x: 20,
              y: 15
            }
          }
        )
        .setOrigin(0.5)
        .setDepth(500);
      
        this.tweens.add({
          targets: banner,
          alpha: 0,
          delay: 3000,
          duration: 1000,
          onComplete: () => banner.destroy()
        });
      
      }


    this.healthText.setText(
      `Health: ${this.health}`
    );
    this.healthBar.displayWidth =
     Math.max(0, this.health * 2.5);

    this.energyText.setText(
      `Energy: ${this.energy}`
    );
    this.energyBar.displayWidth =
  Math.max(0, this.energy * 2.5);

    this.scoreText.setText(
      `Score: ${this.score}`
    );

    this.darknessText.setText(
      `Darkness: ${Math.floor(this.darkness)}%`
    );

    this.darkOverlay.setAlpha(
        Math.min(
          this.darkness / 100,
          0.7
        )
      );

    if (
      this.health <= 0 ||
      this.energy <= 0 ||
      this.darkness >= 100
    ) {

        this.scene.start(
            "GameOverScene",
            {
              score:this.score
            }
          );

    }

  }

}