import React from "react";

import {CloseButton} from "@/components/ui/CloseButton";

interface Props {
    onClose: () => void
}

const CartDrawerHeaderComponent: React.FC<Props> = ({onClose}) => {
    return (
        <div className="flex items-center justify-between p-5 border-b border-candy-pink/20">
            <h2 className="text-xl font-bold text-candy-brown">Your Cart</h2>
            <CloseButton onClickButton={onClose} />
        </div>
    )
}

export const CartDrawerHeader = React.memo(CartDrawerHeaderComponent);