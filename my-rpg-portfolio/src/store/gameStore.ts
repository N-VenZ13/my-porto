import { create } from 'zustand';

interface GameState {
  currentView: 'game' | 'ui';
  activeModal: 'projects' | 'about' | 'skills' | 'contact' | null;
  interactionPrompt: string | null;
  
  // Actions
  openModal: (modal: 'projects' | 'about' | 'skills' | 'contact') => void;
  closeModal: () => void;
  setInteractionPrompt: (text: string | null) => void;
}

export const useGameStore = create<GameState>((set) => ({
  currentView: 'game',
  activeModal: null,
  interactionPrompt: null,

  openModal: (modal) => set({ currentView: 'ui', activeModal: modal }),
  closeModal: () => set({ currentView: 'game', activeModal: null }),
  setInteractionPrompt: (text) => set({ interactionPrompt: text }),
}));