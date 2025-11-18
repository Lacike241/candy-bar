"use client";
import {AnimatePresence, motion} from "framer-motion";
import {useConfirmModal} from "@/store/useConfirmModal";

export const ConfirmModal = () => {
    const {open, closeModal, title, message, onConfirm} = useConfirmModal();

    return (
        <AnimatePresence>
            {open && (
                <motion.div
                    className="fixed inset-0 z-[999] bg-[#fffaf4]/20 backdrop-blur-sm flex items-center justify-center"
                    initial={{opacity: 0}}
                    animate={{opacity: 1}}
                    exit={{opacity: 0}}
                >
                    <motion.div
                        initial={{scale: 0.8, opacity: 0}}
                        animate={{scale: 1, opacity: 1}}
                        exit={{scale: 0.8, opacity: 0}}
                        className="
              relative inset-0 z-[999] overflow-hidden p-6 rounded-2xl max-w-sm w-full shadow-xl
              bg-gradient-to-br from-[#fffdf9] to-[#fff4ec] border border-candy-pink/50"
                    >
                        <h2 className="text-xl font-bold text-candy-brown mb-2">{title}</h2>
                        <p className="text-candy-brown/80 mb-6">{message}</p>

                        <div className="flex justify-end gap-3">
                            <button
                                className="px-4 py-2 rounded-lg bg-gray-200 text-candy-brown hover:bg-gray-300"
                                onClick={closeModal}
                            >
                                Cancel
                            </button>
                            <button
                                onClick={() => {
                                    onConfirm();
                                    closeModal();
                                }}
                                className="px-4 py-2 rounded-lg bg-candy-mint text-white hover:bg-candy-mint/90 shadow hover:brightness-110"
                            >
                                Confirm
                            </button>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}