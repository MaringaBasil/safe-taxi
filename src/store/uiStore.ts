import { create } from 'zustand';

interface UIState {
  isSidebarOpen: boolean;
  isModalOpen: boolean;
  modalContent: React.ReactNode | null;
  toast: {
    message: string;
    type: 'success' | 'error' | 'info' | 'warning';
    visible: boolean;
  };

  toggleSidebar: () => void;
  setSidebarOpen: (isOpen: boolean) => void;
  openModal: (content: React.ReactNode) => void;
  closeModal: () => void;
  showToast: (message: string, type?: 'success' | 'error' | 'info' | 'warning') => void;
  hideToast: () => void;
}

export const useUIStore = create<UIState>((set) => ({
  isSidebarOpen: false,
  isModalOpen: false,
  modalContent: null,
  toast: {
    message: '',
    type: 'info',
    visible: false,
  },

  toggleSidebar: () => set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),

  setSidebarOpen: (isSidebarOpen) => set({ isSidebarOpen }),

  openModal: (modalContent) => set({ isModalOpen: true, modalContent }),

  closeModal: () => set({ isModalOpen: false, modalContent: null }),

  showToast: (message, type = 'info') => set({
    toast: { message, type, visible: true },
  }),

  hideToast: () => set((state) => ({
    toast: { ...state.toast, visible: false },
  })),
}));

