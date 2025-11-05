export type Product = {
    id: string;
    title: string;
    description: string;
    image: string;
    price: string;
};

export type ProductEdge = { node: {
    id: string;
    title: string;
    description: string;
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