import HeroImage from "@/components/page/HeroImage";
import HeroText from "@/components/page/HeroText";

export default function Hero() {
    return (
        <section className="relative w-full overflow-hidden bg-candy-gradient text-white py-24 md:py-36">
            <div className="absolute inset-0 opacity-20 bg-[url('https://www.liana.sk/thumbs/800x400-drop-80/238-9331-dizajn-bez-nazvu-21.png')] bg-cover bg-center"></div>
            <div className="relative z-10 max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center gap-10">
                <HeroText />
                <HeroImage />
            </div>
        </section>
    );
}