import React from "react";
import Link from "next/link";
import {ClearButton} from "@/components/ui/ClearButton";

interface Props {
    onClickClose: () => void
    total: number
}

export const CartDrawerFooter: React.FC<Props> = ({total, onClickClose}) => {
    return (
        <div className="border-t border-candy-pink/20 p-5 space-y-3 bg-white/70 backdrop-blur-lg">
            <div className="flex justify-between text-candy-brown font-semibold text-lg">
                <span>Total</span>
                <span>€{total.toFixed(2)}</span>
            </div>
            <div className="flex gap-3">
                <ClearButton />
                <Link
                    href="/cart"
                    onClick={onClickClose}
                    className="flex-1 bg-candy-mint text-white rounded-xl py-2 font-semibold shadow hover:brightness-110 transition text-center"
                >
                    View cart
                </Link>
            </div>
        </div>
    )
}