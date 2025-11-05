"use client"
import React from "react";

interface Props {
    onclick?: () => void;
    href?: string;
    className?: string;
    text: string
}

export const Button: React.FC<Props> = ({className, text, ...props}) => {

    return (
        <div className="mt-12">
            <a
                className={`inline-block btn bg-candy-mint hover:bg-candy-pink text-white px-8 py-3 text-lg ${className}`}
                {...props}
            >
                {text}
            </a>
        </div>
    );
}
