import Phaser from 'phaser';
import { EventBus } from '../EventBus';
import { Player } from '../entities/Player';
import { InteractiveObject } from '../entities/InteractiveObject'; // Import ini

export class MainScene extends Phaser.Scene {
    private player!: Player;
    private interactiveObjects: InteractiveObject[] = [];

    constructor() {
        super('MainScene');
    }

    preload() {
        this.load.setBaseURL('https://labs.phaser.io');
        // PENTING: Ganti URL ini dengan path lokalmu 'assets/alex.png' nanti
        // Ini contoh spritesheet RPG standar 32x32 pixel per frame
        // Kita pakai aset demo Phaser agar kamu bisa langsung test run
        this.load.spritesheet('player', 'assets/sprites/spaceman.png', { 
            frameWidth: 16, 
            frameHeight: 16 
        });
        
        // Load tileset untuk lantai (placeholder)
        this.load.image('tiles', 'assets/maps/iso-64x64-building.png'); 
    }

    create() {
        // 1. Buat Lantai (Tiled Background)
        // Kita buat lantai luas agar kamera bisa bergerak
        this.add.tileSprite(0, 0, 2000, 2000, 'tiles').setOrigin(0).setAlpha(0.5);

        // 2. Setup Animations
        this.createPlayerAnimations();

        // 3. Spawn Player (di tengah map)
        this.player = new Player(this, 400, 300, 'player');

        // 4. Spawn Objek Interaktif
        // 1. Spawn Player
        this.player = new Player(this, 400, 300, 'player');

        // 2. Spawn Objek Interaktif (Contoh: Komputer untuk Projects)
        // Kita pakai sprite 'logo' phaser dulu sebagai placeholder komputer
        const computer = new InteractiveObject(
            this, 
            600, 300,        // Posisi di sebelah kanan player
            'logo',          // Texture (nanti ganti gambar PC)
            'projects',      // ID Modal
            'Check Projects' // Teks Prompt
        );
        computer.setScale(0.5); // Kecilin dikit
        this.interactiveObjects.push(computer);

        // 3. Spawn Objek Interaktif Lain (Contoh: NPC/Bookshelf untuk Skills)
        const bookshelf = new InteractiveObject(
            this,
            200, 300,        // Posisi di sebelah kiri player
            'logo',
            'skills',
            'View Skills'
        );
        bookshelf.setScale(0.5);
        bookshelf.setTint(0xff0000); // Merah biar beda
        this.interactiveObjects.push(bookshelf);


        // 4. Setup Collision/Overlap Logic
        // Loop semua objek interaktif untuk cek overlap dengan player
        this.interactiveObjects.forEach(obj => {
            this.physics.add.overlap(
                this.player,
                obj,
                () => obj.onOverlapStart(), // Callback saat nempel
                undefined,
                this
            );
        });

        // 4. Setup Kamera (Follow Player)
        // this.cameras.main.startFollow(this.player, true);
        // this.cameras.main.setZoom(2.5); // Zoom in agar terlihat retro pixel
        // this.cameras.main.setBounds(0, 0, 2000, 2000); // Batas dunia game

        // 4. Setup Kamera (UPDATED)
        this.cameras.main.startFollow(this.player, true);
        this.cameras.main.setBounds(0, 0, 2000, 2000);
        
        // Panggil fungsi zoom responsif
        this.handleResponsiveZoom();

        // Listener: Kalau user resize browser, adjust zoom lagi
        this.scale.on('resize', this.handleResponsiveZoom, this);

        // 5. Emit Event siap
        EventBus.emit('current-scene-ready', this);


    }

    handleResponsiveZoom() {
        const width = this.scale.width;
        const height = this.scale.height;

        // Logic: Semakin kecil layar, zoom semakin kecil agar area pandang tetap luas
        // Desktop (1920px) -> Zoom 2.0 (Pixel art terlihat jelas & retro)
        // Laptop (1366px) -> Zoom 1.5
        // Mobile (< 600px) -> Zoom 1.0 atau 1.2
        
        let zoomLevel = 1.0;

        if (width > 1400) {
            zoomLevel = 2.0; 
        } else if (width > 1000) {
            zoomLevel = 1.5;
        } else {
            zoomLevel = 1.2;
        }

        this.cameras.main.setZoom(zoomLevel);
    }

    update() {
        if (this.player) this.player.update();

        // Cek interaksi untuk setiap objek
        this.interactiveObjects.forEach(obj => {
            obj.update();
            
            // Logic Manual untuk "On Overlap End"
            // (Phaser overlap hanya fire saat nempel, tidak ada event bawaan 'onExit')
            // Jadi kita cek manual jaraknya.
            if (!this.physics.overlap(this.player, obj)) {
                obj.onOverlapEnd();
            }
        });        

    }

    // Helper untuk membuat animasi
    private createPlayerAnimations() {
        // Karena kita pakai 'spaceman.png' dari phaser labs (16x16),
        // urutan frame mungkin beda dengan aset RPG Maker.
        // Sesuaikan angka 'frames' di bawah dengan spritesheet kamu nanti.
        
        this.anims.create({
            key: 'player-idle-down',
            frames: this.anims.generateFrameNumbers('player', { start: 0, end: 0 }),
        });

        this.anims.create({
            key: 'player-walk-down',
            frames: this.anims.generateFrameNumbers('player', { start: 0, end: 1 }),
            frameRate: 8,
            repeat: -1
        });

        this.anims.create({
            key: 'player-walk-up',
            frames: this.anims.generateFrameNumbers('player', { start: 11, end: 12 }),
            frameRate: 8,
            repeat: -1
        });

        this.anims.create({
            key: 'player-walk-left', // Spaceman cuma punya kanan, kita flip nanti
            frames: this.anims.generateFrameNumbers('player', { start: 8, end: 9 }),
            frameRate: 8,
            repeat: -1
        });

        this.anims.create({
            key: 'player-walk-right',
            frames: this.anims.generateFrameNumbers('player', { start: 8, end: 9 }),
            frameRate: 8,
            repeat: -1
        });
    }
}