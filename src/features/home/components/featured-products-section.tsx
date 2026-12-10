import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { featuredProducts } from "../data/featured-products";

export default function FeaturedProductsSection() {
    return (
        <section className="bg-background py-20 sm:py-24">
            <div className="mx-auto max-w-7xl px-5 lg:px-8">

                {/* Section Header */}
                <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                        <span className="text-xs font-semibold tracking-[0.2em] text-primary">
                            OUR PRODUCTS
                        </span>

                        <h2 className="mt-3 text-2xl font-bold text-text-primary sm:text-3xl">
                            محصولات منتخب
                        </h2>

                        <p className="mt-3 text-sm leading-7 text-text-secondary">
                            انتخاب‌هایی خاص برای استایلی ماندگار
                        </p>
                    </div>

                    <Link
                        href="/products"
                        className="inline-flex items-center gap-2 text-sm font-medium text-primary transition-colors hover:text-primary-hover"
                    >
                        مشاهده همه محصولات
                        <ArrowLeft size={17} />
                    </Link>
                </div>

                {/* Products Grid */}
                <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
                    {featuredProducts.map((product) => {
                        const Icon = product.icon;

                        return (
                            <Link
                                key={product.id}
                                href={`/products/${product.slug}`}
                                className="group min-w-0"
                            >
                                {/* Product Image Placeholder */}
                                <div className="relative aspect-[4/5] overflow-hidden bg-surface-secondary">
                                    {product.label && (
                                        <span className="absolute right-3 top-3 z-10 bg-primary px-3 py-1.5 text-[10px] font-medium text-white">
                                            {product.label}
                                        </span>
                                    )}

                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className="absolute h-44 w-44 rounded-full border border-primary/10 transition-transform duration-700 group-hover:scale-125 sm:h-56 sm:w-56" />

                                        <div className="absolute h-32 w-32 rounded-full bg-primary/5 transition-transform duration-700 group-hover:scale-110 sm:h-40 sm:w-40" />

                                        <Icon
                                            size={88}
                                            strokeWidth={0.8}
                                            className="relative text-primary transition-transform duration-500 group-hover:scale-110 sm:h-28 sm:w-28"
                                        />
                                    </div>

                                    <span className="absolute bottom-4 left-4 flex h-10 w-10 translate-y-3 items-center justify-center rounded-full bg-white text-primary opacity-0 shadow-sm transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                                        <ArrowLeft size={18} />
                                    </span>
                                </div>

                                {/* Product Details */}
                                <div className="pt-4">
                                    <span className="text-xs text-text-secondary">
                                        {product.category}
                                    </span>

                                    <h3 className="mt-2 text-sm font-semibold text-text-primary transition-colors group-hover:text-primary sm:text-base">
                                        {product.name}
                                    </h3>

                                    <div className="mt-3 flex items-center justify-between gap-2">
                                        <span className="text-xs text-text-secondary">
                                            قیمت
                                        </span>

                                        <span className="text-xs font-medium text-primary sm:text-sm">
                                            به‌زودی
                                        </span>
                                    </div>
                                </div>
                            </Link>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}