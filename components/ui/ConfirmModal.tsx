"use client";

import {motion, AnimatePresence} from "framer-motion";
import React from "react";

interface Props {
    open: boolean,
    onClose: () => void,
    onConfirm: () => void,
    title: string,
    message: string
}

export const ConfirmModal: React.FC<Props> = ({open, onClose, onConfirm, title, message}) => {
    return (
        <AnimatePresence>
            {open && (
                <motion.div
                    className="fixed inset-0 bg-candy-cream/5 backdrop-blur-sm flex items-center justify-center z-[999]"
                    initial={{opacity: 0}}
                    animate={{opacity: 1}}
                    exit={{opacity: 0}}
                >
                    <motion.div
                        className="rounded-2xl p-6 max-w-sm w-full shadow-xl border border-candy-pink/50 bg-gradient-to-br from-[#fffdf9] to-[#fff4ec]"
                        initial={{scale: 0.8, opacity: 0}}
                        animate={{scale: 1, opacity: 1}}
                        exit={{scale: 0.8, opacity: 0}}
                    >
                        <h2 className="text-xl font-bold text-candy-brown mb-2">{title}</h2>
                        <p className="text-candy-brown/80 mb-6">{message}</p>

                        <div className="flex justify-end gap-3">
                            <button
                                onClick={onClose}
                                className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 text-candy-brown"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={() => {
                                    onConfirm();
                                    onClose();
                                }}
                                className="px-4 py-2 rounded-lg bg-candy-mint text-white hover:bg-candy-mint/90"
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