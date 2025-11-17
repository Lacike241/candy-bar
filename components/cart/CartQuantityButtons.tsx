"use client";

import React from "react";

import {useCartStore} from "@/store/cartStore";
import {CartProduct} from "@/types/product_types";

interface Props {
    item: CartProduct
    isSmallText?: boolean
}

const CartQuantityButtonsComponent: React.FC<Props> = ({item, isSmallText}) => {
    const {updateQty} = useCartStore();

    const textSm = isSmallText ? 'text-sm' : ''

    return (
        <div className="flex items-center gap-2">
            <button
                onClick={() => updateQty(item.id, Math.max(1, item.quantity - 1))}
                className={`px-2 py-1 rounded-md bg-candy-cream text-candy-brown hover:brightness-105 ${textSm}`}
            >
                -
            </button>
            <span className={`w-6 text-center font-medium text-candy-brown ${textSm}`}>
                {item.quantity}
          </span>
            <button
                onClick={() => updateQty(item.id, item.quantity + 1)}
                className={`px-2 py-1 rounded-md bg-candy-cream text-candy-brown hover:brightness-105 ${textSm}`}
            >
                +
            </button>
        </div>
    );
}

export const CartQuantityButtons = React.memo(CartQuantityButtonsComponent);