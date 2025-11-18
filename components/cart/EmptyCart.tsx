"use client";

import Link from "next/link";

export const EmptyCart = () => {

    return (
        <div className="text-center text-candy-brown/70 mt-20">
            <p className="mb-4">Your cart is empty 🍭</p>
            <Link
                href="/products"
                className="bg-candy-mint text-white px-6 py-2 rounded-xl font-semibold shadow hover:brightness-110 transition"
            >
                Go Shopping
            </Link>
        </div>
    );
}