"use client";

import React from "react";

import {useCartStore} from "@/store/cartStore";
import {CartProduct} from "@/types/product_types";
import {CartQuantityButtons} from "@/components/cart/CartQuantityButtons";

interface Props {
    item: CartProduct
}

const CartDrawerItemComponent: React.FC<Props> = ({item}) => {
    const {removeItem} = useCartStore();
    return (
        <div className="flex gap-3 items-center bg-white/60 rounded-xl p-3 shadow-sm">
            <img
                src={item.image}
                alt={item.title}
                className="rounded-xl object-cover h=[60px] w-[60px]"
            />
            <div className="flex-1">
                <h3 className="font-semibold text-candy-brown text-sm truncate">{item.title}</h3>
                <p className="text-xs text-candy-brown/60 mb-1">{item.price ? (+item.price).toFixed(2): 0.00} €</p>
                <CartQuantityButtons item={item} isSmallText />
            </div>
            <button
                onClick={() => removeItem(item.id)}
                className="text-candy-pink hover:scale-110 transition text-sm"
            >
                ✕
            </button>
        </div>
    );
}

export const CartDrawerItem = React.memo(CartDrawerItemComponent);