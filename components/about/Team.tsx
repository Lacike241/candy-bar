"use client";

import {motion} from "framer-motion";

export const Team = () => {
    return (
        <motion.div
            initial={{opacity: 0, y: 20}}
            animate={{opacity: 1, y: 0}}
            transition={{delay: 0.6}}
            className="mt-20 max-w-2xl mx-auto text-center bg-white/40 border border-candy-pink/40 rounded-3xl p-10 backdrop-blur-md shadow-xl"
        >
            <div
                className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-candy-pink/60 to-candy-green/60 flex items-center justify-center text-4xl">
                🍬
            </div>

            <h3 className="text-2xl font-bold text-candy-brown mt-6">Meet the Founder</h3>

            <p className="text-candy-brown/80 mt-4 leading-relaxed text-sm">
                CandyBar began as a small passion project inspired by nostalgia, childhood joy,
                and the love for creating moments of sweetness. Today, that spirit lives in every
                product we make — crafted with care, color, and imagination.
            </p>

            <p className="mt-6 font-medium text-candy-brown/60 italic">— The CandyBar Team</p>
        </motion.div>

    );
}