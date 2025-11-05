"use client";

import {useEffect, useState} from "react";
import {shopifyFetch} from "@/utils/shopifyFetch";
import {ProductQuery} from "@/queries/product";
import {Button} from "@/components/ui/Button";
import {Product, ProductEdge} from "@/types/product_types";
import {ProductGrid} from "@/components/page/ProductGrid";
import {ProductGridSkeleton} from "@/components/page/ProductGridSkeleton";
import {ProductEmpty} from "@/components/page/ProductEmpty";

export default function ProductsContent() {

    const [products, setProducts] = useState<Product[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const getProducts = async () => {
            setIsLoading(true);
            setError(null);
            const res = await shopifyFetch(ProductQuery)
            if (res.error) {
                setError(res.error)
                setIsLoading(false)
                return
            }
            if (res.products?.edges) {
                const result: Product[] = res.products.edges.map((edge: ProductEdge) => ({
                    id: edge.node.id,
                    title: edge.node.title,
                    description: edge.node.description,
                    image: edge.node.images.edges[0].node.url,
                    price: edge.node.priceRange.minVariantPrice.amount + ' €',
                }))
                setProducts(result)
            }
            setIsLoading(false)
            setError(null)
        }
        getProducts()
    }, [])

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
                    (<ProductEmpty error={'error'}/>) :
                    (<ProductGrid products={products}/>)
                }
                <Button text={'View All Products →'} href="/shop"/>
            </div>
        </section>
    );
}