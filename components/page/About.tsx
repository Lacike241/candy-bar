"use client";

import { motion } from "framer-motion";

export default function About() {
    return (
        <section className="relative py-24 md:py-32 bg-white overflow-hidden">
            <div className="absolute inset-0 overflow-hidden opacity-40">
                <div className="absolute w-72 h-72 bg-candy-pink rounded-full blur-3xl top-10 left-0 animate-pulse"></div>
                <div className="absolute w-96 h-96 bg-candy-mint rounded-full blur-3xl bottom-0 right-0 animate-pulse delay-200"></div>
            </div>

            <div className="relative max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center gap-12">
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.7 }}
                    viewport={{ once: true }}
                    className="flex-1"
                >
                    <div className="rounded-3xl overflow-hidden shadow-lg">
                        <img
                            src="https://cdn-icons-png.flaticon.com/512/169/169871.png"
                            alt="Candy shop"
                            className="object-cover w-full aspect-[3/2]"
                        />
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.7 }}
                    viewport={{ once: true }}
                    className="flex-1 text-center md:text-left"
                >
                    <h2 className="text-4xl md:text-5xl font-display text-candy-brown mb-6">
                        Our Sweet Story 🍭
                    </h2>
                    <p className="text-candy-brown/80 leading-relaxed mb-6 text-lg">
                        CandyBar started as a small kitchen experiment by two friends who
                        believed happiness comes in pastel colors and sweet bites. Today,
                        we craft handmade treats using natural ingredients, creating a
                        little magic in every piece.
                    </p>
                    <p className="text-candy-brown/70 leading-relaxed mb-8">
                        From caramel drizzle to strawberry clouds — every candy is made
                        with love, packed with joy, and sent to bring smiles around the
                        world.
                    </p>
                    <a href={'/about'} className="btn text-lg shadow-lg">Learn more</a>
                </motion.div>
            </div>
        </section>
    );
}