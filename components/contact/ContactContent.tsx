"use client";
import {motion} from "framer-motion";

import {ContactForm} from "@/components/contact/ContactForm";

export default function ContactContent() {
    return (
        <>
            <motion.h1
                initial={{opacity: 0, y: 20}}
                animate={{opacity: 1, y: 0}}
                className="text-4xl font-bold text-candy-brown mb-6"
            >
                Contact Us
            </motion.h1>

            <motion.p
                initial={{opacity: 0, y: 20}}
                animate={{opacity: 1, y: 0}}
                className="text-candy-brown/80 mb-12"
            >
                Got a question, suggestion, or just want to say hi?
                We'd love to hear from you!
            </motion.p>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white/60 border border-candy-pink/40 backdrop-blur-md rounded-2xl p-6 shadow-md mb-10 text-left"
            >
                <h2 className="text-xl font-semibold text-candy-brown mb-2">Visit Us</h2>

                <p className="text-candy-brown/80">
                    CandyBar Shop<br />
                    Sweet Street 12<br />
                    841 01 Lovely City<br />
                    Slovakia
                </p>

                <p className="text-candy-brown/70 mt-3 text-sm">📞 +421 900 123 456</p>
                <p className="text-candy-brown/70 text-sm">✉️ hello@candybar.com</p>
            </motion.div>

            <ContactForm />
        </>
    );
}