import ProductsContent from "@/components/products/ProductsContent";
import {Suspense} from "react";

export default function ProductsPage() {
    return (
        <section className="min-h-screen bg-[#fffef8] pt-28 pb-16 px-6">
            <div className="max-w-6xl mx-auto">
                <h1 className="text-4xl font-semibold text-center text-candy-brown mb-10">
                    Our Sweet Selection
                </h1>
                <Suspense>
                    <ProductsContent/>
                </Suspense>
            </div>
        </section>
    );
}