"use client"

import React from "react";
import {toast} from "sonner";

import {useCartStore} from "@/store/cartStore";
import {Product} from "@/types/product_types";

interface Props {
    className?: string
    label?: string
    product: Product
}

export const AddToCartButton: React.FC<Props> = ({className,label, product}) => {
    const addItem = useCartStore((state) => state.addItem);

    return (
        <button
            onClick={(e) => {
                e.preventDefault()
                addItem(product)
                toast.success(`${product.title} was added to your cart! 🛒`);
            }}
            className={className ?? "bg-candy-mint text-white font-semibold px-3 py-2 rounded-xl shadow hover:brightness-110 transition"}
        >
            {label ?? 'Add to cart'}
        </button>
    )
}