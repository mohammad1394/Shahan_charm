import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { categories } from "../data/categories";

export default function CategorySection() {
    return (
        <section id="categories" className="bg-surface py-20 sm:py-24">
            <div className="mx-auto max-w-7xl px-5 lg:px-8">

                {/* Section Header */}
                <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                        <span className="text-xs font-semibold tracking-[0.2em] text-primary">
                            OUR COLLECTION
                        </span>

                        <h2 className="mt-3 text-2xl font-bold text-text-primary sm:text-3xl">
                            دسته‌بندی محصولات
                        </h2>

                        <p className="mt-3 text-sm leading-7 text-text-secondary">
                            مجموعه‌ای از محصولات چرمی برای سلیقه‌های متفاوت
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

                {/* Category Cards */}
                <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
                    {categories.map((category) => {
                        const Icon = category.icon;

                        return (
                            <Link
                                key={category.id}
                                href={category.href}
                                className="group"
                            >
                                <div className="relative flex aspect-[4/5] flex-col justify-between overflow-hidden bg-background p-5 transition-colors duration-300 hover:bg-surface-secondary sm:p-7">

                                    {/* Decorative Elements */}
                                    <span className="absolute -left-12 -top-12 h-40 w-40 rounded-full border border-primary/10 transition-transform duration-500 group-hover:scale-125" />

                                    <span className="absolute -left-5 -top-5 h-28 w-28 rounded-full border border-primary/10" />

                                    {/* Number */}
                                    <div className="relative flex items-center justify-between">
                                        <span className="text-xs tracking-widest text-text-secondary">
                                            {category.number}
                                        </span>

                                        <span className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-primary transition-all duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-white">
                                            <ArrowLeft size={16} />
                                        </span>
                                    </div>

                                    {/* Icon */}
                                    <div className="relative flex flex-1 items-center justify-center">
                                        <div className="flex h-24 w-24 items-center justify-center rounded-full bg-primary/5 transition-all duration-500 group-hover:scale-110 group-hover:bg-primary/10 sm:h-32 sm:w-32">
                                            <Icon
                                                size={58}
                                                strokeWidth={1}
                                                className="text-primary sm:h-16 sm:w-16"
                                            />
                                        </div>
                                    </div>

                                    {/* Title */}
                                    <div className="relative">
                                        <h3 className="text-base font-bold text-text-primary sm:text-lg">
                                            {category.title}
                                        </h3>

                                        <p className="mt-2 text-xs text-text-secondary sm:text-sm">
                                            {category.description}
                                        </p>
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