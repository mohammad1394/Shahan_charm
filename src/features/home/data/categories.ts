import {
    BriefcaseBusiness,
    Handbag,
    Wallet,
    Watch,
} from "lucide-react";

export const categories = [
    {
        id: "shoulder-bag",
        title: "کیف دوشی",
        description: "همراهی برای هر روز",
        href: "/products?category=shoulder-bag",
        icon: Handbag,
        number: "01",
    },
    {
        id: "wallet",
        title: "کیف پول",
        description: "ظرافت در جزئیات",
        href: "/products?category=wallet",
        icon: Wallet,
        number: "02",
    },
    {
        id: "handbag",
        title: "کیف دستی",
        description: "انتخابی برای سلیقه خاص",
        href: "/products?category=handbag",
        icon: BriefcaseBusiness,
        number: "03",
    },
    {
        id: "accessories",
        title: "اکسسوری چرمی",
        description: "جزئیات کوچک، تفاوت بزرگ",
        href: "/products?category=accessories",
        icon: Watch,
        number: "04",
    },
];