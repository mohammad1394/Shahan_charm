import Header from "@/components/layout/header";

import HeroSection from "@/features/home/components/hero-section";
import CategorySection from "@/features/home/components/category-section";
import FeaturedProductsSection from "@/features/home/components/featured-products-section";

export default function Home() {
    return (
        <>
            <Header />

            <main>
                <HeroSection />
                <CategorySection />
                <FeaturedProductsSection />
            </main>
        </>
    );
}