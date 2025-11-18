"use client";

import {X} from 'lucide-react'
import React from "react";

import {useCartStore} from "@/store/cartStore";
import {Product} from "@/types/product_types";
import {useConfirmModal} from "@/store/useConfirmModal";

interface Props {
    productId: Product['id']
    productTitle: Product['title']
    isIcon?: boolean
}

export const RemoveButton: React.FC<Props> = ({isIcon, productId, productTitle}) => {
    const {removeItem} = useCartStore();
    const {openModal} = useConfirmModal();

    const handleConfirmRemove = () => {
        removeItem(productId);
    }

    const handleClickRemove = ()=>{
        openModal({
            title: "Remove product?",
            message: `Are you sure you want to remove ${productTitle} from your cart?`,
            onConfirm: handleConfirmRemove
        })
    }

    return (
        <>
            {isIcon ?
                (<X
                    className="text-candy-pink text-sm cursor-pointer hover:scale-110"
                    onClick={handleClickRemove}
                />) :
                (<button
                    onClick={handleClickRemove}
                    className="text-candy-pink text-sm mt-1 hover:underline"
                >
                    Remove
                </button>)
            }
        </>
    );
}