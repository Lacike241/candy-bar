"use client";

import {motion, AnimatePresence} from "framer-motion";
import React from "react";

import {CartDrawerFooter} from "@/components/cart/CartDrawerFooter";
import {CartDrawerHeader} from "@/components/cart/CartDrawerHeader";
import {CartDrawerItem} from "@/components/cart/CartDrawerItem";
import {useCartStore} from "@/store/cartStore";

interface Props {
    isOpen: boolean;
    onClose: () => void;
}

const CartDrawerComponent: React.FC<Props> = ({isOpen, onClose}) => {
    const {items, clearCart} = useCartStore();
    const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Overlay */}
                    <motion.div
                        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
                        initial={{opacity: 0}}
                        animate={{opacity: 1}}
                        exit={{opacity: 0}}
                        onClick={onClose}
                    />

                    {/* Drawer */}
                    <motion.div
                        className="fixed right-0 top-0 h-screen w-full max-w-md
                       bg-gradient-to-b from-[#fdf9f8] via-[#f6fefb] to-[#ecfef6]
                       backdrop-blur-xl border-l border-white/30 shadow-2xl z-50
                       flex flex-col"
                        initial={{x: "100%"}}
                        animate={{x: 0}}
                        exit={{x: "100%"}}
                        transition={{type: "spring", damping: 22, stiffness: 240}}
                    >
                        <CartDrawerHeader onClose={onClose} />

                        {/* Items */}
                        <div
                            className="flex-1 overflow-y-auto p-5 space-y-3 scrollbar-thin scrollbar-thumb-candy-pink/40 scrollbar-track-transparent">
                            {items.length === 0 ? (
                                <p className="text-center text-candy-brown/70 mt-10">
                                    Your cart is empty 🍬
                                </p>
                            ) : (
                                items.map((item) => <CartDrawerItem key={item.id} item={item}/>)
                            )}
                        </div>

                        {/* Footer */}
                        {items.length > 0 && (
                            <CartDrawerFooter total={total} onClickClear={clearCart} onClickClose={onClose}/>
                        )}
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}

export const CartDrawer = React.memo(CartDrawerComponent);