"use client";
import {motion} from "framer-motion";

export const ContactForm = () => {
    return (
        <motion.form
            initial={{opacity: 0, y: 20}}
            animate={{opacity: 1, y: 0}}
            transition={{delay: 0.15}}
            className="bg-white/70 border border-candy-pink/40 backdrop-blur-md rounded-3xl p-8 shadow-lg space-y-5"
        >
            <input
                type="text"
                placeholder="Your Name"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white/60 focus:outline-none focus:border-candy-mint"
            />

            <input
                type="email"
                placeholder="Your Email"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white/60 focus:outline-none focus:border-candy-mint"
            />

            <textarea
                rows={4}
                placeholder="How can we help?"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white/60 focus:outline-none focus:border-candy-mint"
            />

            <button
                type="submit"
                className="w-full py-3 rounded-xl bg-candy-mint text-white font-semibold hover:bg-candy-mint/90 transition"
            >
                Send Message
            </button>
        </motion.form>
    );
}