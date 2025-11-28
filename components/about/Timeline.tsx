"use client";

import {motion} from "framer-motion";
import {TimelineItem} from "@/components/about/TimelineItem";

export const Timeline = () => {
    return (
        <motion.div
            initial={{opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true}}
            transition={{duration: 0.6}}
            className="mt-24 max-w-3xl mx-auto"
        >
            <h2 className="text-3xl font-bold text-candy-brown mb-10 text-center">
                Our Sweet Journey
            </h2>

            <div className="relative border-l-2 border-candy-pink/40 pl-8 space-y-14">
                <TimelineItem
                    text={'The very first handmade candy batches were created — simple, colorful,and made with love.'}
                    year={'2024'}
                    dotClassName={'from-candy-pink to-candy-green'}
                />

                <TimelineItem
                    text={'CandyBar as a brand was born — a playful idea becoming a sweet reality.'}
                    year={'Early 2025'}
                    dotClassName={'from-candy-green to-candy-yellow'}
                />

                <TimelineItem
                    text={'The flavor collection expanded, new recipes were tested, and the signature CandyBar style was shaped.'}
                    year={'Mid 2025'}
                    dotClassName={'from-candy-yellow to-candy-pink'}
                />

                <TimelineItem
                    text={'Launch of the online store powered by Shopify, bringing sweetness to customers worldwide.'}
                    year={'Late 2025'}
                    dotClassName={'from-candy-pink to-candy-purple'}
                />

            </div>
        </motion.div>
    );
}