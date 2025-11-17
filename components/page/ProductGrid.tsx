"use client";

import {motion} from "framer-motion";
import React from "react";

import {AddToCartButton} from "@/components/cart/AddToCartButton";
import {Product} from "@/types/product_types";

interface Props {
    products: Product[]
}

export const ProductGrid: React.FC<Props> = ({products}) => {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map((p, i) => (
                <motion.div
                    key={p.id}
                    initial={{opacity: 0, y: 20}}
                    whileInView={{opacity: 1, y: 0}}
                    viewport={{once: true}}
                    transition={{delay: i * 0.1, duration: 0.5}}
                    className="product-card flex flex-col"
                >
                    <img
                        src={p.image}
                        alt={p.title}
                        className="h-56 w-full object-cover"
                    />
                    <div className="p-5 flex flex-col flex-1">
                        <h3 className="text-lg font-semibold text-candy-brown mb-2">
                            {p.title}
                        </h3>
                        <p className="text-sm text-candy-brown/70 mb-4 flex-1">
                            {p.description}
                        </p>
                        <div className="flex items-center justify-between mt-auto">
                            <span className="font-medium text-candy-pink">{p.price ? (+p.price).toFixed(2) : 0.00 } €</span>
                            <AddToCartButton product={p} className={"btn px-4 py-1 text-sm"} label={"Buy"} />
                        </div>
                    </div>
                </motion.div>
            ))}
        </div>
    );
}