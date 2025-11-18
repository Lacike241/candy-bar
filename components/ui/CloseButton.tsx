import React from "react";
import {X} from "lucide-react";

interface Props {onClickButton: () => void}

const CloseButtonComponent: React.FC<Props> = ({onClickButton}) => {
    return (
        <button onClick={onClickButton}>
            <X className="w-6 h-6 text-candy-brown/70 hover:text-candy-brown transition"/>
        </button>
    )
}

export const CloseButton = React.memo(CloseButtonComponent);