"use client"

import {ProductDetailQuery} from "@/queries/product";
import {useEffect, useState} from "react";
import {Product} from "@/types/product_types";
import {shopifyFetch} from "@/utils/shopifyFetch";
import {useParams} from 'next/navigation'

export const useGetProductDetail = () => {
    const params = useParams();
    const [product, setProduct] = useState<Product>();
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const getProduct = async () => {
            setIsLoading(true);
            setError(null);
            const res = await shopifyFetch(ProductDetailQuery, {
                handle: params.handle,
            })
            if (res.error) {
                setError(res.error)
                setIsLoading(false)
                return
            }
            if (res.product) {
                const result: Product = {
                    id: res.product.id,
                    handle: params.handle as string,
                    title: res.product.title,
                    description: res.product.description,
                    image: res.product.images.edges[0].node.url,
                    price: res.product.priceRange.minVariantPrice.amount,
                    amount: '€',
                    category: {
                        name: 'name'
                    }
                }
                setProduct(result)
            }
            setIsLoading(false)
            setError(null)
        }
        getProduct()
    }, [params.handle])

    return {
        product, isLoading, error,
    }
}