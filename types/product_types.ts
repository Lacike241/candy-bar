export type Product = {
    id: string;
    handle: string;
    title: string;
    description: string;
    image: string;
    price: number;
    amount: string
    category: {
        name: string
    },
};

export interface CartProduct extends Product {
    quantity: number
}


export type ProductEdge = { node: {
    id: string;
    handle: string;
    title: string;
    description: string;
    category: {
        name: string
    };
    priceRange: {
        minVariantPrice: {
            amount: string;
            currencyCode: string;
        };
    };
    images: {
        edges: {
            node: {url: string;}
        }[]
    };
} };