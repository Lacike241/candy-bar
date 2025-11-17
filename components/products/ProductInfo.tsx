"use client"

import React from "react";

import {AddToCartButton} from "@/components/cart/AddToCartButton";
import {Product} from "@/types/product_types";

interface Props {
    product: Product
}

export const ProductInfo: React.FC<Props> =({product}) => {

    return (
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center pt-32 pb-16 px-6">
            <div className="relative w-full aspect-square bg-white rounded-2xl shadow-sm overflow-hidden">
                <img
                    src={product.image}
                    alt={product.title}
                    className="object-cover transition-transform duration-500 hover:scale-105"
                />
            </div>

            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-sm">
                <h1 className="text-4xl font-semibold text-candy-brown mb-4">
                    {product.title}
                </h1>
                <p className="text-candy-brown/70 leading-relaxed mb-6">
                    {product.description}
                </p>
                <p className="text-2xl font-bold text-candy-pink mb-6">
                    {product.price ? (+product.price).toFixed(2) : 0.00} €
                </p>
                <AddToCartButton product={product} className="bg-gradient-to-r from-[#06d6a0] to-[#04b88a] hover:scale-105 active:scale-95 transition-transform text-white px-6 py-3 rounded-full font-medium" />
            </div>
        </div>
    )
}