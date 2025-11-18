"use client";

import {motion} from "framer-motion";
import {OurStory} from "@/components/about/OurStory";
import {Timeline} from "@/components/about/Timeline";
import {ValuesItem} from "@/components/about/ValuesItem";
import {Team} from "@/components/about/Team";

const VALUES = [
    { title: "Quality Ingredients", desc: "Only the finest natural flavors and colors.", icon: "🍓" },
    { title: "Handmade With Love", desc: "Every candy is crafted by real human hands.", icon: "💗" },
    { title: "Happiness First", desc: "Our goal is simple — make your day a bit sweeter.", icon: "✨" }
]

export default function AboutContent() {
    return (
        <>

            <motion.h1
                initial={{opacity: 0, y: 20}}
                animate={{opacity: 1, y: 0}}
                className="text-4xl font-bold text-candy-brown mb-6"
            >
                About CandyBar
            </motion.h1>

            <motion.p
                initial={{opacity: 0, y: 20}}
                animate={{opacity: 1, y: 0}}
                transition={{delay: 0.1}}
                className="text-lg text-candy-brown/80 max-w-2xl mx-auto mb-16"
            >
                CandyBar was created with one simple mission: bring joy, color, and sweetness into everyday life.
                Every treat we craft is handcrafted with love, care, and a sprinkle of magic.
            </motion.p>

            <OurStory />

            <Timeline />

            <div className="grid md:grid-cols-3 gap-6 mt-16">
                {VALUES.map((v, i) => (
                    <ValuesItem key={i} {...v} i={i} />
                ))}
            </div>

            <Team />
        </>
    );
}