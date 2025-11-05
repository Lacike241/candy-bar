import About from "@/components/page/About";
import Hero from "@/components/page/Hero";
import ProductsContent from "@/components/page/ProductsContent";
import Reviews from "@/components/page/Reviews";
import Footer from "@/components/page/Footer";

export default function Home() {
  return (
    <div /*className="flex-col min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black bg-candy-gradient"*/ >
        <Hero />
        <ProductsContent />
        <About />
        <Reviews />
        <Footer />
    </div>
  );
}
