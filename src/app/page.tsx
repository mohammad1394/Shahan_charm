import Header from "@/components/layout/header";
import HeroSection from "@/features/home/components/hero-section";
import CategorySection from "@/features/home/components/category-section";

export default function Home() {
    return (
        <>
            <Header />

            <main>
                <HeroSection />
                <CategorySection />
            </main>
        </>
    );
}