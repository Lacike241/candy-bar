"use client";

import {motion} from "framer-motion";
import React from "react";

interface Props {
    title: string,
    desc: string,
    icon: string
    i: number
}

export const ValuesItem: React.FC<Props> = ({icon, desc, title, i}) => {
    return (
        <motion.div
            initial={{opacity: 0, y: 20}}
            animate={{opacity: 1, y: 0}}
            transition={{delay: 0.25 + i * 0.1}}
            className="bg-white/50 border border-candy-pink/40 backdrop-blur-md rounded-2xl p-6 shadow-lg"
        >
            <div className="text-4xl mb-3">{icon}</div>
            <h3 className="text-xl font-semibold text-candy-brown mb-2">{title}</h3>
            <p className="text-candy-brown/70 text-sm">{desc}</p>
        </motion.div>

    );
}