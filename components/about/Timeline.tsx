"use client";

import {motion} from "framer-motion";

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

                {/* 2024 */}
                <div className="relative">
                    <div
                        className="absolute -left-[13px] top-1 w-6 h-6 rounded-full bg-gradient-to-br from-candy-pink to-candy-green shadow-md"></div>
                    <h3 className="text-xl font-semibold text-candy-brown">2024</h3>
                    <p className="text-candy-brown/70 mt-1">
                        The very first handmade candy batches were created — simple, colorful,
                        and made with love.
                    </p>
                </div>

                {/* Early 2025 */}
                <div className="relative">
                    <div
                        className="absolute -left-[13px] top-1 w-6 h-6 rounded-full bg-gradient-to-br from-candy-green to-candy-yellow shadow-md"></div>
                    <h3 className="text-xl font-semibold text-candy-brown">Early 2025</h3>
                    <p className="text-candy-brown/70 mt-1">
                        CandyBar as a brand was born — a playful idea becoming a sweet reality.
                    </p>
                </div>

                {/* Mid 2025 */}
                <div className="relative">
                    <div
                        className="absolute -left-[13px] top-1 w-6 h-6 rounded-full bg-gradient-to-br from-candy-yellow to-candy-pink shadow-md"></div>
                    <h3 className="text-xl font-semibold text-candy-brown">Mid 2025</h3>
                    <p className="text-candy-brown/70 mt-1">
                        The flavor collection expanded, new recipes were tested, and the
                        signature CandyBar style was shaped.
                    </p>
                </div>

                {/* Late 2025 */}
                <div className="relative">
                    <div
                        className="absolute -left-[13px] top-1 w-6 h-6 rounded-full bg-gradient-to-br from-candy-pink to-candy-purple shadow-md"></div>
                    <h3 className="text-xl font-semibold text-candy-brown">Late 2025</h3>
                    <p className="text-candy-brown/70 mt-1">
                        Launch of the online store powered by Shopify, bringing sweetness to
                        customers worldwide.
                    </p>
                </div>

            </div>
        </motion.div>
    );
}