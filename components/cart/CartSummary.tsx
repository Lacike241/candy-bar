"use client";

import { useCartStore } from "@/store/cartStore";
import Link from "next/link";

export function CartSummary({ total }: { total: number }) {
    const { clearCart } = useCartStore();

    return (
        <div className="bg-white/70 backdrop-blur-xl rounded-2xl p-6 shadow-md h-fit border border-candy-pink/10">
            <h2 className="text-xl font-semibold text-candy-brown mb-4">
                Order Summary
            </h2>

            <div className="flex justify-between text-candy-brown mb-2">
                <span>Subtotal</span>
                <span>€{total.toFixed(2)}</span>
            </div>

            <div className="flex justify-between text-candy-brown/70 text-sm mb-6">
                <span>Shipping</span>
                <span>Calculated at checkout</span>
            </div>

            <div className="flex justify-between text-lg font-semibold text-candy-brown mb-6">
                <span>Total</span>
                <span>€{total.toFixed(2)}</span>
            </div>

            <div className="space-y-3">
                <button
                    onClick={clearCart}
                    className="w-full bg-candy-cream text-candy-brown rounded-xl py-2 font-medium shadow hover:brightness-110 transition"
                >
                    Clear cart
                </button>

                {/* Placeholder for checkout link */}
                <Link
                    href="#"
                    className="block text-center w-full bg-candy-mint text-white rounded-xl py-2 font-semibold shadow hover:brightness-110 transition"
                >
                    Proceed to Checkout
                </Link>
            </div>
        </div>
    );
}