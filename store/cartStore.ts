import {create} from "zustand";
import {persist, devtools} from "zustand/middleware";
import type {} from '@redux-devtools/extension'

import {CartProduct, Product} from "@/types/product_types";


interface CartState {
    items: CartProduct[],
    addItem: (product: Product) => void,
    removeItem: (id: string) => void,
    updateQty: (id: string, qty: number) => void,
    clearCart: () => void,
}

export const useCartStore = create<CartState>()(
    devtools(
        persist(
            (set, get) => ({
                items: [],
                addItem: (product) => {
                    const existing = get().items.find((i) => i.id === product.id);
                    if (existing) {
                        return set({
                            items: get().items.map((i) =>
                                i.id === product.id ? {...i, quantity: i.quantity + 1} : i
                            ),
                        });
                    }
                    set({items: [...get().items, {...product, quantity: 1}]});
                },
                removeItem: (id) =>
                    set({items: get().items.filter((i) => i.id !== id)}),
                updateQty: (id, qty) =>
                    set({
                        items: get().items.map((i) =>
                            i.id === id ? {...i, quantity: qty} : i
                        ),
                    }),
                clearCart: () => set({items: []}),
            }),
            {
                name: 'cart-storage',
            },
        ),
    ),
)