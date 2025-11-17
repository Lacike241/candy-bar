"use client";

import {ShoppingCart} from 'lucide-react'
import {useCallback, useState} from "react";

import {useCartStore} from "@/store/cartStore";
import {CartDrawer} from "@/components/cart/CartDrawer";

export default function Header() {
    const [isOpen, setIsOpen] = useState(false);
    const items = useCartStore((s) => s.items);
    const totalQty = items.reduce((sum, i) => sum + i.quantity, 0);
    const [open, setOpen] = useState(false);

    const handleClose = useCallback(() => setOpen(false), []);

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
                            <a href="/cart" className="hover:text-candy-pink transition-colors">
                                Cart
                            </a>
                        </li>
                    </ul>
                </nav>

                {/* 🛒 Cart */}
                <div className="items-center gap-3">
                    <button
                        className="relative group transition-transform hover:scale-110"
                        aria-label="Open cart"
                        onClick={() => setOpen(true)}
                    >
                            <ShoppingCart className="w-6 h-6 text-candy-brown group-hover:text-candy-pink" />
                        {/* badge placeholder */}
                         <span className="absolute -top-1 -right-2 text-xs bg-candy-pink text-white px-1.5 rounded-full">{totalQty}</span>
                    </button>
                    <CartDrawer isOpen={open} onClose={handleClose} />
                </div>
            </div>
        </header>
    );
}