import { create } from "zustand";
import { persist } from "zustand/middleware";

type ModalStore = {
  isOpen: boolean;
  openModal: () => void;
  closeModal: () => void;
};

export const useModal = create<ModalStore>()(
  persist(
    (set) => ({
      isOpen: false,
      openModal: () => set({ isOpen: true }),
      closeModal: () => set({ isOpen: false }),
    }),
    {
      name: "modal-store",
      partialize: (state) => ({ isOpen: state.isOpen }),
    },
  ),
);
