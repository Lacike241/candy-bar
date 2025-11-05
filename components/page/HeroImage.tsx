"use client";

import {motion} from "framer-motion";

export default function HeroImage() {
    return (
        <motion.div
            initial={{opacity: 0, scale: 0.95}}
            animate={{opacity: 1, scale: 1}}
            transition={{duration: 0.9, delay: 0.3}}
            className="flex-1 flex justify-center md:justify-end"
        >
            <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-3xl overflow-hidden shadow-2xl">
                <img
                    src="https://www.liana.sk/thumbs/800x400-drop-80/238-9331-dizajn-bez-nazvu-21.png"
                    alt="Candy assortment"
                    className="object-center object-cover w-full h-full"
                />
                <div className="absolute inset-0 bg-white/10 backdrop-blur-[1px]"></div>
            </div>
        </motion.div>
    );
}