"use client";

import {toast} from "sonner";
import React from "react";

import {ClearButton} from "@/components/ui/ClearButton";
import {useCartStore} from "@/store/cartStore";
import {useConfirmModal} from "@/store/useConfirmModal";

export function CartSummary({ total }: { total: number }) {
    const {clearCart} = useCartStore();
    const {openModal} = useConfirmModal();

    const handleConfirmCheckout = ()=>{
        clearCart()
        toast.success("Your order has been placed!");
    }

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
                <span>{total.toFixed(2)} €</span>
            </div>

            <div className="flex gap-3 flex-col">
                <ClearButton />
                <button
                    onClick={()=> openModal({
                        onConfirm: handleConfirmCheckout,
                        title: "Complete your order?",
                        message: `This will finalize your purchase. (${total.toFixed(2)}€)`,
                    })}
                    className="flex-1 text-center bg-candy-mint text-white rounded-xl py-2 font-semibold shadow hover:brightness-110 transition"
                >
                    Proceed to Checkout
                </button>
            </div>
        </div>
    );
}