"use client"

import React from "react";

const CATEGORIES = ["All", "Chocolate", "Candy", "Chocolate Covered Fruit", "Marshmallows", "Popcorn"];

interface Props {
    activeCategory: string;
    onSetActiveCategory: (category: string) => void;
    onSortBy: (sortBy: string) => void;
    sortBy: string
}

export const ProductCategoryFilterComponent: React.FC<Props> = ({activeCategory, onSetActiveCategory, sortBy, onSortBy}) => {

    return (<div className="flex flex-col md:flex-row md:items-center md:justify-between mb-10 gap-4">
                    <div className="flex flex-wrap justify-center md:justify-start gap-3">
                        {CATEGORIES.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => onSetActiveCategory(cat)}
                                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                                    activeCategory === cat
                                        ? "bg-candy-pink text-white shadow-sm"
                                        : "bg-white border border-candy-pink/30 text-candy-brown hover:bg-candy-pink/10"
                                }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    <div>
                        <select
                            value={sortBy}
                            onChange={(e) => onSortBy(e.target.value)}
                            className="border border-candy-pink/30 rounded-full px-4 py-2 bg-white text-sm text-candy-brown focus:outline-none"
                        >
                            <option value="none">Sort by</option>
                            <option value="price-asc">Price: Low → High</option>
                            <option value="price-desc">Price: High → Low</option>
                        </select>
                    </div>
                </div>
        )
}

export const ProductCategoryFilter = React.memo(ProductCategoryFilterComponent);