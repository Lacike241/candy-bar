"use client"

import {useGetProductDetail} from "@/hooks/useGetProductDetail";
import ProductSkeleton from "@/components/products/ProductSkeleton";
import {ProductEmpty} from "@/components/products/ProductEmpty";
import {ProductInfo} from "@/components/products/ProductInfo";

export default function ProductDetail() {
    const {product, isLoading} = useGetProductDetail()

    return isLoading ? (<ProductSkeleton/>) :
        product ? (<ProductInfo product={product}/>) :
            (<ProductEmpty/>);
}