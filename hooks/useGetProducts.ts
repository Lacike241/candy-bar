"use client"

import {useEffect, useState} from "react";
import {Product, ProductEdge} from "@/types/product_types";
import {shopifyFetch} from "@/utils/shopifyFetch";

export const useGetProducts = (query: string, variables = {}) => {
    const [products, setProducts] = useState<Product[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const getProducts = async () => {
            setIsLoading(true);
            setError(null);
            const res = await shopifyFetch(query, variables)
            if (res.error) {
                setError(res.error)
                setIsLoading(false)
                return
            }
            if (res.products?.edges) {
                const result: Product[] = res.products.edges.map((edge: ProductEdge) => ({
                    id: edge.node.id,
                    description: edge.node.description,
                    handle: edge.node.handle,
                    image: edge.node.images.edges[0].node.url,
                    price: edge.node.priceRange.minVariantPrice.amount,
                    amount: + ' €',
                    title: edge.node.title,
                    category: {
                        name: edge.node.category.name
                    }
                }))
                setProducts(result)
            }
            setIsLoading(false)
            setError(null)
        }
        getProducts()
    }, [])
    return {products, isLoading, error}
}