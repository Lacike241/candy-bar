"use client"

import Link from "next/link";
import {useMemo} from "react";

import {AddToCartButton} from "@/components/cart/AddToCartButton";
import {ProductEmpty} from "@/components/page/ProductEmpty";
import {ProductGridSkeleton} from "@/components/page/ProductGridSkeleton";
import {ProductCategoryFilter} from "@/components/products/ProductCategoryFilter";
import {useFilterAndSort} from "@/hooks/useFilterAndSort";
import {useGetProducts} from "@/hooks/useGetProducts";
import {AllProductQuery} from "@/queries/product";

export default function ProductsContent() {
    const {handleSetCategory, handleSortBy, sortBy, activeCategory} = useFilterAndSort()

    const {products, isLoading, error} = useGetProducts(AllProductQuery)

    const filteredProducts = useMemo(() => {
        let filtered = activeCategory === "All"
            ? products
            : products.filter(p => p.category.name === activeCategory);
        if (sortBy === "price-asc") {
            filtered = [...filtered].sort((a, b) => a.price - b.price);
        } else if (sortBy === "price-desc") {
            filtered = [...filtered].sort((a, b) => {
                return +b.price - +a.price
            });
        }
        return filtered;
    }, [products, activeCategory, sortBy]);

    return isLoading ? (<ProductGridSkeleton count={8}/>) : error || products.length === 0 ?
        (<ProductEmpty error={error}/>) : (
            <>
                <ProductCategoryFilter
                    onSetActiveCategory={handleSetCategory}
                    activeCategory={activeCategory}
                    sortBy={sortBy}
                    onSortBy={handleSortBy}
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {filteredProducts.map((product) => (
                        <Link
                            key={product.handle}
                            href={`/products/${product.handle}`}
                            className="group block bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow overflow-hidden"
                        >
                            <div className="relative aspect-square">
                                <img
                                    src={product.image}
                                    alt={product.title}
                                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                            </div>
                            <div className="p-4">
                                <h2 className="text-lg font-medium text-candy-brown mb-1">
                                    {product.title}
                                </h2>
                                <p className="text-sm text-candy-brown/70 mb-2 line-clamp-2">
                                    {product.description}
                                </p>
                                <p className="text-candy-pink font-semibold flex items-center justify-between mb-2">
                                    {product.price ? (+product.price).toFixed(2) : 0.00} €
                                    <AddToCartButton product={product} />
                                </p>
                            </div>
                        </Link>
                    ))}
                </div>
            </>
        )
}