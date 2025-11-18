"use client";

import {motion} from "framer-motion";

export const OurStory = () => {
    return (
        <motion.div
            initial={{opacity: 0, y: 20}}
            animate={{opacity: 1, y: 0}}
            transition={{delay: 0.2}}
            className="rounded-3xl bg-white/50 p-10 shadow-xl border border-candy-pink/40 backdrop-blur-md"
        >
            <h2 className="text-2xl font-semibold text-candy-brown mb-4">Our Story</h2>

            <p className="text-candy-brown/80 leading-relaxed">
                What started as a tiny home-based project turned into a colorful candy dream.
                We focus on quality ingredients, bold flavors, and charming presentation.
                From cotton candy clouds to handcrafted lollipops, we want every product
                to feel like a little celebration.
            </p>
        </motion.div>
    );
}