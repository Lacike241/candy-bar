"use client";

import React from "react";

import {CartQuantityButtons} from "@/components/cart/CartQuantityButtons";
import {RemoveButton} from "@/components/ui/RemoveButton";
import {CartProduct} from "@/types/product_types";

interface Props {
    item: CartProduct
}

const CartDrawerItemComponent: React.FC<Props> = ({item}) => {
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
            <RemoveButton productId={item.id} productTitle={item.title} isIcon />
        </div>
    );
}

export const CartDrawerItem = React.memo(CartDrawerItemComponent);