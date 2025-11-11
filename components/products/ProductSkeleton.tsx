"use client"

export default function ProductSkeleton() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-pink-50 to-candy-mint/20">
            <div className="animate-pulse w-full max-w-5xl px-6 grid md:grid-cols-2 gap-10">
                <div className="w-full h-96 bg-white/50 rounded-3xl shadow-inner"/>
                <div className="flex flex-col gap-4">
                    <div className="h-8 w-2/3 bg-white/50 rounded-lg"/>
                    <div className="h-6 w-1/2 bg-white/50 rounded-lg"/>
                    <div className="h-5 w-3/4 bg-white/50 rounded-lg"/>
                    <div className="h-10 w-40 bg-white/60 rounded-xl mt-4"/>
                </div>
            </div>
        </div>)
}