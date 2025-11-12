"use client";

import {useState} from "react";

export default function Header() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <header className="fixed top-0 left-0 w-full z-50 bg-[#fffef8]/70 backdrop-blur-md shadow-sm transition-all">
            <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
                {/* 🍬 Logo */}
                <div className="text-2xl font-semibold text-candy-brown tracking-wide flex flex-row items-center gap-2 text-nowrap pr-4">
                    CandyBar🍬
                </div>

                {/* 📱 Mobile menu toggle */}
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="md:hidden text-candy-brown focus:outline-none"
                >
                    ☰
                </button>

                {/* 🧁 Menu */}
                <nav
                    className={`${
                        isOpen ? "block" : "hidden"
                    } absolute top-full left-0 w-full bg-[#fffef8]/90 md:bg-transparent md:static md:block`}
                >
                    <ul className="flex flex-col md:flex-row md:items-center gap-4 text-center md:gap-8 text-candy-brown text-sm font-medium py-4 md:py-0">
                        <li>
                            <a href="/" className="hover:text-candy-pink transition-colors">
                                Home
                            </a>
                        </li>
                        <li>
                            <a href="/products" className="hover:text-candy-pink transition-colors">
                                Products
                            </a>
                        </li>
                        <li>
                            <a href="/shop" className="hover:text-candy-pink transition-colors">
                                Cart
                            </a>
                        </li>
                    </ul>
                </nav>

                {/* 🛒 Cart */}
                <div className="hidden md:flex items-center gap-3">
                    <button
                        className="relative group transition-transform hover:scale-110"
                        aria-label="Open cart"
                    >
                        <a className="flex justify-center mb-4 text-[#06d6a0] text-xl" href="/shop">
                            {"★"}
                        </a>
                        {/* badge placeholder */}
                        {/* <span className="absolute -top-1 -right-2 text-xs bg-candy-pink text-white px-1.5 rounded-full">2</span> */}
                    </button>
                </div>
            </div>
        </header>
    );
}