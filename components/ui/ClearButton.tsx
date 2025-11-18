"use client";

import React from "react";

import {useCartStore} from "@/store/cartStore";
import {useConfirmModal} from "@/store/useConfirmModal";

interface Props {}

export const ClearButton: React.FC<Props> = () => {
    const {clearCart} = useCartStore();
    const {openModal} = useConfirmModal();

    return (
        <>
            <button
                onClick={()=> openModal({
                    message: `Are you sure you want to remove all products from your cart?`,
                    onConfirm: clearCart,
                    title: 'Clear The cart?'
                })}
                className="flex-1 bg-candy-cream text-candy-brown rounded-xl py-2 font-medium shadow hover:brightness-110 transition"
            >
                Clear cart
            </button>
        </>
    );
}