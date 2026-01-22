import Phaser from 'phaser';
import { EventBus } from '../EventBus';

export class InteractiveObject extends Phaser.Physics.Arcade.Sprite {
    private zoneId: string;
    private promptText: string;
    private interactionKey!: Phaser.Input.Keyboard.Key;
    private isPlayerOverlapping: boolean = false;

    constructor(
        scene: Phaser.Scene, 
        x: number, 
        y: number, 
        texture: string, 
        zoneId: string, // ID unik, misal 'projects'
        promptText: string // Teks untuk UI, misal 'Open Projects'
    ) {
        super(scene, x, y, texture);
        this.zoneId = zoneId;
        this.promptText = promptText;

        // Tambahkan ke scene
        scene.add.existing(this);
        scene.physics.add.existing(this, true); // true = Static (tidak bergerak ditabrak)

        // Setup tombol E
        if (scene.input.keyboard) {
            this.interactionKey = scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.E);
        }
    }

    update() {
        // Jika player dekat DAN tekan E
        if (this.isPlayerOverlapping && Phaser.Input.Keyboard.JustDown(this.interactionKey)) {
            // Trigger Event ke React
            EventBus.emit('open-modal', this.zoneId);
            
            // Reset state agar prompt hilang saat modal buka
            this.onOverlapEnd();
        }
    }

    // Dipanggil saat Player menyentuh area ini
    onOverlapStart() {
        if (!this.isPlayerOverlapping) {
            this.isPlayerOverlapping = true;
            this.setTint(0x13ec13); // Efek visual: Objek jadi hijau saat didekati
            EventBus.emit('show-prompt', this.promptText); // Kabari React
        }
    }

    // Dipanggil saat Player menjauh
    onOverlapEnd() {
        if (this.isPlayerOverlapping) {
            this.isPlayerOverlapping = false;
            this.clearTint(); // Hapus warna hijau
            EventBus.emit('hide-prompt'); // Kabari React
        }
    }
}