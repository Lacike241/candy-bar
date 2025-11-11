"use client";

import { motion } from "framer-motion";

type EmptyStateProps = {
    error: string | null;
    onRetry?: () => void;
};

export function ProductEmpty({ error, onRetry }: EmptyStateProps) {
    const isError = Boolean(error);

    return (
        <div className="flex flex-col items-center justify-center text-center py-24 px-6">
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="bg-white rounded-3xl shadow-md p-10 max-w-md"
            >
                <div className="text-5xl mb-4">🍭</div>
                <h2 className="text-2xl font-display text-candy-brown mb-3">
                    {isError ? "Oops! Something went wrong" : "No candy yet..."}
                </h2>
                <p className="text-candy-brown/70 mb-6">
                    {isError
                        ? "We couldn’t load your sweet treats right now. Try again in a moment."
                        : "It looks like the candy shelf is empty right now."}
                </p>

                {onRetry && (
                    <button
                        onClick={onRetry}
                        className="btn bg-candy-mint hover:bg-candy-pink text-white"
                    >
                        Try again
                    </button>
                )}
            </motion.div>
        </div>
    );
}