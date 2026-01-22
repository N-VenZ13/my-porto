import Phaser from 'phaser';

export class Player extends Phaser.Physics.Arcade.Sprite {
    private cursors!: Phaser.Types.Input.Keyboard.CursorKeys;
    private keyW!: Phaser.Input.Keyboard.Key;
    private keyA!: Phaser.Input.Keyboard.Key;
    private keyS!: Phaser.Input.Keyboard.Key;
    private keyD!: Phaser.Input.Keyboard.Key;
    private speed: number = 160; // Kecepatan jalan

    constructor(scene: Phaser.Scene, x: number, y: number, texture: string) {
        super(scene, x, y, texture);

        // Tambahkan ke Scene dan Physics engine
        scene.add.existing(this);
        scene.physics.add.existing(this);

        // Setup collision (kotak tabrakan) sedikit lebih kecil dari gambar agar realistis
        this.setBodySize(this.width * 0.6, this.height * 0.5);
        this.setOffset(this.width * 0.2, this.height * 0.5);
        this.setCollideWorldBounds(true);
        this.setScale(1.5); // Perbesar sedikit jika asetnya kecil (16px)

        // Setup Input (WASD + Arrows)
        if (scene.input.keyboard) {
            this.cursors = scene.input.keyboard.createCursorKeys();
            this.keyW = scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.W);
            this.keyA = scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.A);
            this.keyS = scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.S);
            this.keyD = scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.D);
        }

        // Mulai animasi diam
        this.play('player-idle-down');
    }

    update() {
        if (!this.body) return;

        const body = this.body as Phaser.Physics.Arcade.Body;
        
        // Reset kecepatan
        body.setVelocity(0);

        let velocityX = 0;
        let velocityY = 0;

        // Input Logic (Support WASD & Arrow Keys)
        if (this.cursors.left.isDown || this.keyA.isDown) {
            velocityX = -1;
        } else if (this.cursors.right.isDown || this.keyD.isDown) {
            velocityX = 1;
        }

        if (this.cursors.up.isDown || this.keyW.isDown) {
            velocityY = -1;
        } else if (this.cursors.down.isDown || this.keyS.isDown) {
            velocityY = 1;
        }

        // Normalize vector (agar jalan diagonal tidak lebih ngebut)
        if (velocityX !== 0 || velocityY !== 0) {
            const length = Math.sqrt(velocityX * velocityX + velocityY * velocityY);
            velocityX /= length;
            velocityY /= length;
            
            // Apply speed
            body.setVelocity(velocityX * this.speed, velocityY * this.speed);
        }

        // Animation Logic
        if (velocityX < 0) {
            this.anims.play('player-walk-left', true);
        } else if (velocityX > 0) {
            this.anims.play('player-walk-right', true);
        } else if (velocityY < 0) {
            this.anims.play('player-walk-up', true);
        } else if (velocityY > 0) {
            this.anims.play('player-walk-down', true);
        } else {
            // Idle animation (Stop di frame terakhir atau animasi idle khusus)
            this.anims.stop();
            
            // Opsional: Set frame idle berdasarkan arah terakhir
            // (Untuk simplifikasi sekarang, kita stop saja)
        }
    }
}