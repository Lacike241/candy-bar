"use client";

import React from "react";

import {CartSummary} from "@/components/cart/CartSummary";
import {EmptyCart} from "@/components/cart/EmptyCart";
import {CartQuantityButtons} from "@/components/cart/CartQuantityButtons";
import {ConfirmModal} from "@/components/ui/ConfirmModal";
import {useCartStore} from "@/store/cartStore";

export default function CartContent() {
    const {items, removeItem} = useCartStore();
    const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

    const [showModal, setShowModal] = React.useState(false);


    return (
        <>
            {items.length === 0 ? (
                <EmptyCart />
            ) : (
                <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
                    {/* Items list */}
                    <div className="lg:col-span-2 space-y-4">
                        {items.map((item) => (
                            <div
                                key={item.id}
                                className="flex items-center gap-3 md:gap-5 bg-white/70 rounded-2xl p-4 shadow-sm"
                            >
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="rounded-xl object-cover w-[90px] h-[90px]"
                                />
                                <div className="flex-1">
                                    <h3 className="font-semibold text-candy-brown text-lg">
                                        {item.title}
                                    </h3>
                                    <p className="text-sm text-candy-brown/70 mb-2">
                                        {item.price ? (+item.price).toFixed(2) : 0.00} €
                                    </p>

                                    <CartQuantityButtons item={item} />
                                </div>

                                <div className="flex flex-col items-end">
                                    <p className="text-candy-brown font-semibold">
                                        {(item.price * item.quantity).toFixed(2)} €
                                    </p>
                                    <ConfirmModal
                                        open={showModal}
                                        onClose={() => setShowModal(false)}
                                        onConfirm={() => removeItem(item.id)}
                                        title={`Remove ${item.title}?`}
                                        message={`Are you sure you want to remove '${item.title}' from your cart?`}
                                    />
                                    <button
                                        onClick={() => setShowModal(true)}
                                        className="text-candy-pink text-sm mt-1 hover:underline"
                                    >
                                        Remove
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Summary */}
                    <CartSummary total={total}/>
                </div>
            )}
        </>
    );
}