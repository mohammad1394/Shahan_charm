import Link from "next/link";
import {
    Search,
    ShoppingBag,
    UserRound,
} from "lucide-react";

const navItems = [
    { label: "صفحه اصلی", href: "/" },
    { label: "فروشگاه", href: "/products" },
    { label: "دسته‌بندی‌ها", href: "/categories" },
    { label: "درباره ما", href: "/about" },
    { label: "تماس با ما", href: "/contact" },
];

export default function Header() {
    return (
        <header className="sticky top-0 z-50 border-b border-border bg-background">
            <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">

                {/* Logo */}
                <Link href="/" className="flex flex-col items-center">
                    <span className="text-2xl font-black tracking-tight text-primary">
                        شاهان چرم
                    </span>

                    <span className="mt-0.5 text-[9px] tracking-[0.25em] text-text-secondary">
                        SHAHAN CHARM
                    </span>
                </Link>

                {/* Navigation */}
                <nav className="hidden items-center gap-8 md:flex">
                    {navItems.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className="text-sm font-medium text-text-primary transition-colors hover:text-primary"
                        >
                            {item.label}
                        </Link>
                    ))}
                </nav>

                {/* Actions */}
                <div className="flex items-center gap-4 text-text-primary">
                    <button
                        type="button"
                        aria-label="جستجو"
                        className="transition-colors hover:text-primary"
                    >
                        <Search size={21} strokeWidth={1.7} />
                    </button>

                    <button
                        type="button"
                        aria-label="حساب کاربری"
                        className="transition-colors hover:text-primary"
                    >
                        <UserRound size={21} strokeWidth={1.7} />
                    </button>

                    <button
                        type="button"
                        aria-label="سبد خرید"
                        className="relative transition-colors hover:text-primary"
                    >
                        <ShoppingBag size={21} strokeWidth={1.7} />

                        <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] text-white">
                            0
                        </span>
                    </button>
                </div>
            </div>
        </header>
    );
}