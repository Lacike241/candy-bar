"use client";

export default function Footer() {
    return (
        <footer className="relative bg-gradient-to-b from-[#fffef8] via-[#9ef5d8] to-[#06d6a0] text-candy-brown pt-16 pb-2 overflow-hidden">
            <div className="relative max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12 items-start">
                {/* 🍭 Logo + motto */}
                <div className="text-center md:text-left">
                    <h3 className="text-3xl font-display font-semibold mb-3 text-candy-brown">
                        CandyBar 🍬
                    </h3>
                    <p className="text-candy-brown/90 text-sm max-w-xs mx-auto md:mx-0">
                        Handcrafted sweets made with love, color and joy. Taste the pastel magic.
                    </p>
                </div>

                {/* 🧁 Navigácia */}
                <div className="text-center">
                    <h4 className="font-semibold mb-3 text-candy-brown">Explore</h4>
                    <ul className="space-y-1 text-candy-brown/90 text-sm">
                        <li><a href="#" className="hover:text-candy-pink transition hover:underline">Shop</a></li>
                        <li><a href="#" className="hover:text-candy-pink transition hover:underline">About</a></li>
                        <li><a href="#" className="hover:text-candy-pink transition hover:underline">Contact</a></li>
                        <li><a href="#" className="hover:text-candy-pink transition hover:underline">FAQ</a></li>
                    </ul>
                </div>

                {/* 💌 Social + email */}
                <div className="text-center md:text-right space-y-4">
                    <h4 className="font-semibold text-candy-brown">Stay Connected</h4>
                    <div className="flex justify-center md:justify-end gap-4">
                        {/* Instagram */}
                        <a href="#" aria-label="Instagram" className="hover:scale-110 transition">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#4e342e" className="w-5 h-5">
                                <path d="M7 2C4.2 2 2 4.2 2 7v10c0 2.8 2.2 5 5 5h10c2.8 0 5-2.2 5-5V7c0-2.8-2.2-5-5-5H7zm10 2a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3h10zM12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 2a3 3 0 1 1 0 6 3 3 0 0 1 0-6zm4.5-.9a.9.9 0 1 0 0-1.8.9.9 0 0 0 0 1.8z" />
                            </svg>
                        </a>
                        {/* TikTok */}
                        <a href="#" aria-label="TikTok" className="hover:scale-110 transition">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#4e342e" className="w-5 h-5">
                                <path d="M12.6 2h3.3c.2 1.3 1 2.4 2 3V8c-1.3-.1-2.5-.5-3.6-1.1v6.5c0 3-2.5 5.5-5.5 5.5S3.3 16.4 3.3 13.4c0-3 2.5-5.5 5.5-5.5.3 0 .6 0 .9.1v3.3c-.3-.1-.6-.2-.9-.2-1.3 0-2.4 1.1-2.4 2.4 0 1.4 1.1 2.4 2.4 2.4 1.4 0 2.4-1.1 2.4-2.4V2z" />
                            </svg>
                        </a>
                        {/* Facebook */}
                        <a href="#" aria-label="Facebook" className="hover:scale-110 transition">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#4e342e" className="w-5 h-5">
                                <path d="M13 3h3V0h-3c-2.8 0-5 2.2-5 5v3H5v4h3v12h4V12h3l1-4h-4V5c0-.5.5-1 1-1z" />
                            </svg>
                        </a>
                    </div>

                    <a
                        href="mailto:hello@candybar.com"
                        className="block text-sm text-candy-brown/70 hover:text-candy-pink transition"
                    >
                        hello@candybar.com
                    </a>
                </div>
            </div>

            <div className="relative border-t border-candy-brown/10 mt-12 py-3 text-center text-sm text-candy-brown/80">
                © {new Date().getFullYear()} CandyBar — sweetly made with 💖
            </div>
        </footer>
    );
}