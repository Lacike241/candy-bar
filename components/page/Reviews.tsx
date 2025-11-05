"use client";

import { motion } from "framer-motion";

const REVIEWS = [
    {
        name: "Sophie L.",
        text: "Absolutely delicious! Every candy feels handmade with love. The strawberry cloud melts in your mouth 🍓💖",
        rating: 5,
    },
    {
        name: "David M.",
        text: "Best candy I've had since childhood! Beautiful packaging and perfect sweetness — 10/10 🎁",
        rating: 5,
    },
    {
        name: "Emma P.",
        text: "My kids went crazy for these! The colors, the flavors, everything feels magical ✨",
        rating: 5,
    },
];

export default function Reviews() {
    return (
        <section className="relative py-24 md:py-32 bg-gradient-to-b from-[#fff7ed] via-[#fff0e6] to-white overflow-hidden">
            <div className="absolute inset-0 opacity-40 pointer-events-none">
                <div className="absolute w-72 h-72 bg-[#ffd6ba] rounded-full blur-3xl top-12 left-12 animate-pulse"></div>
                <div className="absolute w-80 h-80 bg-[#ffe0cc] rounded-full blur-3xl bottom-8 right-16 animate-pulse delay-300"></div>
            </div>

            <div className="relative max-w-5xl mx-auto px-6 text-center">
                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-5xl font-display text-candy-brown mb-16"
                >
                    What Our Customers Say 💕
                </motion.h2>

                <div className="grid md:grid-cols-3 gap-8">
                    {REVIEWS.map((r, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                            viewport={{ once: true }}
                            className="bg-white/80 backdrop-blur-md p-8 rounded-3xl shadow-md hover:shadow-lg transition-shadow"
                        >
                            <div className="flex justify-center mb-4 text-[#ff93a1] text-xl">
                                {"★".repeat(r.rating)}
                            </div>

                            <p className="text-candy-brown/80 italic mb-6">“{r.text}”</p>
                            <p className="text-candy-brown font-semibold">— {r.name}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}