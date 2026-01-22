import { useEffect, useRef } from 'react';
import Phaser from 'phaser';
import { gameConfig } from '../game/config';

export const PhaserGame = () => {
    const gameRef = useRef<Phaser.Game | null>(null);

    useEffect(() => {
        if (gameRef.current === null) {
            // Inisialisasi game hanya sekali
            gameRef.current = new Phaser.Game(gameConfig);
        }

        return () => {
            // Cleanup saat component unmount
            if (gameRef.current) {
                gameRef.current.destroy(true);
                gameRef.current = null;
            }
        };
    }, []);

    return <div id="game-container" className="w-full h-full" />;
};