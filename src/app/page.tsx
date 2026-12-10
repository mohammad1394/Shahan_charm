import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";

import HeroSection from "@/features/home/components/hero-section";
import CategorySection from "@/features/home/components/category-section";
import FeaturedProductsSection from "@/features/home/components/featured-products-section";
import BrandSection from "@/features/home/components/brand-section";

export default function Home() {
    return (
        <>
            <Header />

            <main>
                <HeroSection />
                <CategorySection />
                <FeaturedProductsSection />
                <BrandSection />
            </main>

            <Footer />
        </>
    );
}