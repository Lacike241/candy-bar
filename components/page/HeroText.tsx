"use client";

import {motion} from "framer-motion";

export default function HeroText() {
    return (
        <motion.div
            initial={{opacity: 0, y: 30}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.8}}
            className="flex-1 text-center md:text-left"
        >
            <h1 className="text-5xl md:text-6xl font-display mb-6 leading-tight">
                Sweet moments,<br/> delivered to you 🍭
            </h1>
            <p className="text-lg md:text-xl text-candy-brown/90 max-w-md mx-auto md:mx-0 mb-8">
                Discover handmade sweets, chocolate delights and pastel dreams from
                our CandyBar collection.
            </p>
            <a href={'/products'} className="btn text-lg shadow-lg">Shop now</a>
        </motion.div>
    );
}