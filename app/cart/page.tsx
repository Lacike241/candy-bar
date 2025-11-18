import CartContent from "@/components/cart/CartContent";

export default function CartPage() {
    return (
        <div
            className="min-h-screen bg-gradient-to-b from-[#fffef8] via-[#fef7fa] to-[#f3fff8] py-20 px-6 sm:px-10 lg:px-20">
            <h1 className="text-3xl font-bold text-candy-brown mb-10 text-center">
                Your Shopping Cart 🛒
            </h1>
            <CartContent/>
        </div>
    );
}