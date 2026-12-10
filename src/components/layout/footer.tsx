import Link from "next/link";
import {
    ArrowLeft,
    MapPin,
    Phone,
} from "lucide-react";

const footerLinks = {
    shopping: [
        { title: "فروشگاه", href: "/products" },
        { title: "کیف دوشی", href: "/products?category=shoulder-bag" },
        { title: "کیف پول", href: "/products?category=wallet" },
        { title: "کیف دستی", href: "/products?category=handbag" },
        { title: "اکسسوری چرمی", href: "/products?category=accessories" },
    ],
    support: [
        { title: "درباره ما", href: "/about" },
        { title: "تماس با ما", href: "/contact" },
        { title: "راهنمای خرید", href: "/guide" },
        { title: "قوانین و مقررات", href: "/terms" },
    ],
};

export default function Footer() {
    return (
        <footer className="bg-[#202522] text-white">

            <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8">

                <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">

                    {/* Brand */}
                    <div className="sm:col-span-2 lg:col-span-1">
                        <Link href="/" className="inline-flex flex-col">
                            <span className="text-2xl font-black text-white">
                                شاهان چرم
                            </span>

                            <span className="mt-1 text-[9px] tracking-[0.25em] text-white/50">
                                SHAHAN CHARM
                            </span>
                        </Link>

                        <p className="mt-6 max-w-xs text-sm leading-8 text-white/60">
                            زیبایی در سادگی، ماندگاری در کیفیت.
                            انتخابی خاص برای سلیقه‌های ماندگار.
                        </p>

                        <Link
                            href="/products"
                            className="mt-6 inline-flex items-center gap-2 text-sm text-white transition-colors hover:text-white/60"
                        >
                            مشاهده محصولات
                            <ArrowLeft size={16} />
                        </Link>
                    </div>

                    {/* Shopping Links */}
                    <div>
                        <h3 className="text-sm font-bold">
                            دسترسی سریع
                        </h3>

                        <ul className="mt-6 space-y-4">
                            {footerLinks.shopping.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-white/60 transition-colors hover:text-white"
                                    >
                                        {link.title}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Support Links */}
                    <div>
                        <h3 className="text-sm font-bold">
                            راهنمای مشتریان
                        </h3>

                        <ul className="mt-6 space-y-4">
                            {footerLinks.support.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-white/60 transition-colors hover:text-white"
                                    >
                                        {link.title}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="text-sm font-bold">
                            ارتباط با ما
                        </h3>

                        <div className="mt-6 space-y-5">
                            <div className="flex items-center gap-3 text-sm text-white/60">
                                <Phone size={18} strokeWidth={1.5} />
                                <span>شماره تماس فروشگاه</span>
                            </div>

                            <div className="flex items-center gap-3 text-sm text-white/60">
                                <MapPin size={18} strokeWidth={1.5} />
                                <span>آدرس فروشگاه</span>
                            </div>

                            <Link
                                href="/contact"
                                className="inline-flex items-center gap-2 text-sm text-white transition-colors hover:text-white/60"
                            >
                                اطلاعات تماس
                                <ArrowLeft size={16} />
                            </Link>
                        </div>

                        <Link
                            href="/contact"
                            aria-label="اینستاگرام و شبکه‌های اجتماعی"
                            className="mt-7 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-white hover:bg-white hover:text-[#202522]"
                        >
                            اینستاگرام
                        </Link>
                    </div>
                </div>

                {/* Bottom */}
                <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/15 pt-7 text-center sm:flex-row sm:text-right">
                    <p className="text-xs text-white/50">
                        © {new Date().getFullYear()} شاهان چرم. تمامی حقوق محفوظ است.
                    </p>

                    <span className="text-xs text-white/50">
                        طراحی شده با توجه به جزئیات
                    </span>
                </div>
            </div>
        </footer>
    );
}