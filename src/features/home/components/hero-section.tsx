import Image from "next/image";
import Link from "next/link";

import {
    ArrowLeft,
    Headset,
    ShieldCheck,
    Truck,
} from "lucide-react";

const benefits = [
    {
        title: "ضمانت کیفیت",
        icon: ShieldCheck,
    },
    {
        title: "ارسال سریع",
        icon: Truck,
    },
    {
        title: "پشتیبانی حرفه‌ای",
        icon: Headset,
    },
];

export default function HeroSection() {
    return (
        <section className="overflow-hidden bg-background">
            <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-12 md:grid-cols-2 md:gap-12 md:px-8 md:py-20">

                {/* Content */}
                <div className="flex flex-col items-start text-right">
                    <span className="mb-6 inline-flex items-center gap-2 text-sm font-semibold tracking-wider text-primary">
                        <span className="h-px w-8 bg-primary" />
                        SHAHAN CHARM
                    </span>

                    <h1 className="max-w-xl text-3xl font-bold leading-[1.8] text-text-primary sm:text-4xl lg:text-5xl">
                        زیبایی در سادگی،
                        <span className="block text-primary">
                            ماندگاری در کیفیت.
                        </span>
                    </h1>

                    <p className="mt-5 max-w-lg text-sm leading-8 text-text-secondary sm:text-base">
                        انتخابی خاص برای سلیقه‌های ماندگار؛
                        مجموعه‌ای از محصولات چرمی با طراحی زیبا
                        و کیفیتی که ارزش انتخاب دارد.
                    </p>

                    <div className="mt-8 flex w-full flex-wrap items-center gap-3 sm:w-auto">
                        <Link
                            href="/products"
                            className="inline-flex h-12 items-center justify-center gap-3 rounded-sm bg-primary px-6 text-sm font-medium text-white transition-colors hover:bg-primary-hover"
                        >
                            مشاهده محصولات
                            <ArrowLeft size={18} />
                        </Link>

                        <Link
                            href="/about"
                            className="inline-flex h-12 items-center justify-center rounded-sm border border-border px-6 text-sm font-medium text-text-primary transition-colors hover:border-primary hover:text-primary"
                        >
                            آشنایی با برند
                        </Link>
                    </div>

                    <div className="mt-12 grid w-full grid-cols-3 border-t border-border pt-7">
                        {benefits.map((benefit) => {
                            const Icon = benefit.icon;

                            return (
                                <div
                                    key={benefit.title}
                                    className="flex flex-col items-center gap-3 text-center"
                                >
                                    <Icon
                                        size={23}
                                        strokeWidth={1.5}
                                        className="text-primary"
                                    />

                                    <span className="text-xs text-text-secondary sm:text-sm">
                                        {benefit.title}
                                    </span>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Product Image */}
                <div className="relative mx-auto w-full max-w-[520px]">
                    <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-surface-secondary">
                        <Image
                            src="/shahan-hero.png"
                            alt="کیف چرمی سبز شاهان چرم"
                            fill
                            priority
                            sizes="(max-width: 768px) 100vw, 50vw"
                            className="object-cover"
                        />
                    </div>

                    <div className="absolute -bottom-4 -left-4 -z-10 h-32 w-32 bg-primary/10" />
                </div>
            </div>
        </section>
    );
}