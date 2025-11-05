"use client";

export function ProductGridSkeleton() {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 animate-pulse">
            {[...Array(4)].map((_, i) => (
                <div
                    key={i}
                    className="rounded-2xl overflow-hidden bg-white shadow-md"
                >
                    <div className="h-56 w-full bg-candy-gray" />
                    <div className="p-5">
                        <div className="h-4 bg-candy-gray rounded mb-3 w-3/4" />
                        <div className="h-3 bg-candy-gray rounded mb-2 w-full" />
                        <div className="h-3 bg-candy-gray rounded mb-4 w-5/6" />
                        <div className="h-6 bg-candy-gray rounded w-1/3" />
                    </div>
                </div>
            ))}
        </div>
    );
}