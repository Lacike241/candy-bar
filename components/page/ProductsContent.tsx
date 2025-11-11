"use client";

import {ProductEmpty} from "@/components/page/ProductEmpty";
import {ProductGrid} from "@/components/page/ProductGrid";
import {ProductGridSkeleton} from "@/components/page/ProductGridSkeleton";
import {Button} from "@/components/ui/Button";
import {useGetProducts} from "@/hooks/useGetProducts";
import {ProductQuery} from "@/queries/product";

export default function ProductsContent() {
    const {products, error, isLoading} = useGetProducts(ProductQuery)

    return (
        <section className="py-20 bg-candy-soft">
            <div className="max-w-6xl mx-auto px-6 text-center">
                <h2 className="text-4xl md:text-5xl font-display text-candy-brown mb-4">
                    Our Sweet Selection
                </h2>
                <p className="text-candy-brown/70 mb-10">
                    Handcrafted sweets made with love 💖
                </p>
                {isLoading ? (<ProductGridSkeleton/>) : error || products.length === 0 ?
                    (<ProductEmpty error={error}/>) :
                    (<ProductGrid products={products}/>)
                }
                <Button text={'View All Products →'} href="/products"/>
            </div>
        </section>
    );
}