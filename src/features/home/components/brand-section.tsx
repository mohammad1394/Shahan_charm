import Link from "next/link";

import {
    ArrowLeft,
    BadgeCheck,
    Heart,
    PackageCheck,
    ShieldCheck,
} from "lucide-react";

const brandValues = [
    {
        icon: BadgeCheck,
        title: "توجه به جزئیات",
        description: "اهمیت به طراحی و ظرافت در انتخاب محصولات",
    },
    {
        icon: ShieldCheck,
        title: "کیفیت و ماندگاری",
        description: "تمرکز بر انتخاب محصولات باکیفیت",
    },
    {
        icon: PackageCheck,
        title: "تجربه خرید آسان",
        description: "فرایند خرید ساده و قابل اطمینان",
    },
    {
        icon: Heart,
        title: "احترام به سلیقه شما",
        description: "انتخاب‌هایی متناسب با سلیقه‌های متفاوت",
    },
];

export default function BrandSection() {
    return (
        <section className="bg-primary py-20 text-white sm:py-24">
            <div className="mx-auto max-w-7xl px-5 lg:px-8">

                {/* Brand Introduction */}
                <div className="grid gap-12 md:grid-cols-2 md:items-center">
                    <div>
                        <span className="text-xs font-medium tracking-[0.2em] text-white/60">
                            ABOUT SHAHAN CHARM
                        </span>

                        <h2 className="mt-5 text-3xl font-bold leading-[1.8] sm:text-4xl">
                            زیبایی در جزئیات،
                            <span className="block text-white/65">
                                اصالت در انتخاب.
                            </span>
                        </h2>
                    </div>

                    <div>
                        <p className="text-sm leading-9 text-white/75 sm:text-base">
                            در شاهان چرم، باور داریم که یک انتخاب زیبا
                            می‌تواند بخشی از سبک زندگی شما باشد.
                            هدف ما ارائه مجموعه‌ای از محصولات چرمی
                            با طراحی جذاب و کیفیت مناسب است؛
                            انتخاب‌هایی برای همراهی در لحظه‌های روزمره.
                        </p>

                        <Link
                            href="/about"
                            className="mt-7 inline-flex items-center gap-3 border-b border-white/40 pb-2 text-sm font-medium transition-colors hover:border-white"
                        >
                            بیشتر درباره ما
                            <ArrowLeft size={17} />
                        </Link>
                    </div>
                </div>

                {/* Divider */}
                <div className="my-14 h-px bg-white/15" />

                {/* Brand Values */}
                <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
                    {brandValues.map((value) => {
                        const Icon = value.icon;

                        return (
                            <div key={value.title}>
                                <Icon
                                    size={28}
                                    strokeWidth={1.4}
                                    className="text-white/80"
                                />

                                <h3 className="mt-5 text-sm font-bold sm:text-base">
                                    {value.title}
                                </h3>

                                <p className="mt-3 text-xs leading-7 text-white/60 sm:text-sm">
                                    {value.description}
                                </p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}