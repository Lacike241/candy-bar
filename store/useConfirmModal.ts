import { create } from "zustand";

interface ConfirmModalState {
    open: boolean;
    title: string;
    message: string;
    onConfirm: () => void;
    openModal: (opts: {
        title: string;
        message: string;
        onConfirm: () => void;
    }) => void;
    closeModal: () => void;
}

export const useConfirmModal = create<ConfirmModalState>((set) => ({
    open: false,
    title: "",
    message: "",
    onConfirm: () => {},
    openModal: ({ title, message, onConfirm }) =>
        set({ open: true, title, message, onConfirm }),
    closeModal: () => set({ open: false })
}));