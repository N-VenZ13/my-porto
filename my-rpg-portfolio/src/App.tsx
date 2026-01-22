import { useEffect } from "react";
import { PhaserGame } from "./components/PhaserGame";
import { EventBus } from "./game/EventBus";
import { useGameStore } from "./store/gameStore";
import HUD from "./components/game-ui/HUD"; // Import ini

function App() {
  const {
    activeModal,
    openModal,
    closeModal,
    interactionPrompt,
    setInteractionPrompt,
  } = useGameStore();

  // Listener untuk event dari Phaser
  useEffect(() => {
    const handleOpenModal = (modalType: any) => {
      openModal(modalType);
    };

    // Listener BARU untuk Prompt
    const handleShowPrompt = (text: any) => setInteractionPrompt(text);
    const handleHidePrompt = () => setInteractionPrompt(null);

    EventBus.on("show-prompt", handleShowPrompt);
    EventBus.on("hide-prompt", handleHidePrompt);

    EventBus.on("open-modal", handleOpenModal);

    return () => {
      EventBus.off("open-modal", handleOpenModal);
      EventBus.off("show-prompt", handleShowPrompt);
      EventBus.off("hide-prompt", handleHidePrompt);
    };
  }, [openModal]);

  return (
    <div className="relative w-screen h-screen bg-retro-black overflow-hidden font-display">
      {/* LAYER 1: GAME */}
      <div className="absolute inset-0 z-0">
        <PhaserGame />
      </div>

      {/* LAYER 2: SCANLINE EFFECT (Overlay Estetik) */}
      <div className="pointer-events-none absolute inset-0 z-10 bg-scanlines opacity-30"></div>

      {/* LAYER 3: UI OVERLAY (MODAL) */}
      {activeModal && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-in fade-in duration-300">
          <div className="relative w-full max-w-4xl bg-retro-dark border-2 border-neon-green rounded-lg p-8 shadow-[0_0_20px_rgba(19,236,19,0.3)]">
            {/* Header Modal */}
            <div className="flex justify-between items-center mb-6 border-b border-retro-gray pb-4">
              <h2 className="text-2xl font-bold text-white uppercase tracking-wider">
                System: <span className="text-neon-green">{activeModal}</span>
              </h2>
              <button
                onClick={closeModal}
                className="text-gray-400 hover:text-red-500 transition-colors"
              >
                [ CLOSE X ]
              </button>
            </div>

            {/* Content Placeholder */}
            <div className="text-gray-300 min-h-[300px]">
              <p>
                Konten React akan dirender di sini. Sesuai desain Quest Log
                kamu.
              </p>
              <div className="mt-4 p-4 border border-retro-gray bg-black/50 rounded">
                <p className="text-neon-green font-mono text-sm">
                  {" "}
                  Fetching data...
                </p>
              </div>
            </div>

            <div className="relative z-20 pointer-events-none">
              <HUD /> {/* Pasang disini */}
            </div>

            {/* LAYER BARU: INTERACTION PROMPT */}
            {interactionPrompt && !activeModal && (
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-24 z-30">
                <div className="bg-black/80 border-2 border-neon-green text-white px-4 py-2 rounded shadow-[0_0_10px_#13ec13] animate-bounce">
                  <p className="font-display font-bold text-sm tracking-widest uppercase flex items-center gap-2">
                    <span className="bg-neon-green text-black px-1.5 rounded text-xs font-black">
                      E
                    </span>
                    {interactionPrompt}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* UI HUD (Status Bar) bisa ditaruh di sini (absolute bottom-0) */}
    </div>
  );
}

export default App;

// function App() {
//   return (
//     <div className="min-h-screen bg-black flex items-center justify-center">
//       <h1 className="text-4xl text-green-400 font-bold">
//         Tailwind OK 🎮
//       </h1>
//     </div>
//   )
// }

// export default App
