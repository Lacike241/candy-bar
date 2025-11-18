import AboutContent from "@/components/about/AboutContent";

export default function AboutPage() {
    return (
        <div className="min-h-screen bg-gradient-to-b from-[#fffef8] to-[#fef5e7] py-20 px-6">
            <div className="max-w-4xl mx-auto text-center">
                <AboutContent/>
            </div>
        </div>
    );
}