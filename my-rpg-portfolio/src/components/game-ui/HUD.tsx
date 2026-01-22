import { Gamepad2 } from "lucide-react";

const HUD = () => {
    return (
        <div className="fixed bottom-6 left-6 z-40">
            <div className="bg-retro-black/80 border border-retro-gray rounded-lg p-4 flex items-center gap-4 text-white shadow-lg backdrop-blur-sm">
                <div className="flex flex-col items-center gap-1">
                    <div className="size-8 border border-white/20 rounded flex items-center justify-center text-xs font-bold bg-white/10">W</div>
                    <div className="flex gap-1">
                        <div className="size-8 border border-white/20 rounded flex items-center justify-center text-xs font-bold bg-white/10">A</div>
                        <div className="size-8 border border-white/20 rounded flex items-center justify-center text-xs font-bold bg-white/10">S</div>
                        <div className="size-8 border border-white/20 rounded flex items-center justify-center text-xs font-bold bg-white/10">D</div>
                    </div>
                </div>
                <div className="h-10 w-[1px] bg-white/20"></div>
                <div className="flex flex-col">
                    <span className="text-neon-green font-pixel text-[10px] uppercase tracking-wider">Controls</span>
                    <span className="text-gray-400 text-xs">Move Character</span>
                </div>
            </div>
        </div>
    );
};

export default HUD;