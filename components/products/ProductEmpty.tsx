"use client";

export function ProductEmpty() {

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-pink-50 to-candy-mint/10">
            <div className="text-center p-10 bg-white/70 backdrop-blur-md rounded-3xl shadow-lg max-w-md">
                <h2 className="text-3xl font-bold text-candy-brown mb-2">
                    Product not found
                </h2>
                <p className="text-candy-brown/70 mb-6">
                    The candy you're looking for no longer exists or was never crafted.
                </p>
                <a
                    href="/products"
                    className="px-6 py-3 rounded-xl bg-candy-mint text-white font-semibold shadow hover:brightness-110 transition"
                >
                    Back to Products
                </a>
            </div>
        </div>
    );
}