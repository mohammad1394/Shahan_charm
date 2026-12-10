
import { z } from "zod";

const productImageSchema = z.object({
    url: z.string().url("آدرس تصویر معتبر نیست"),
    publicId: z.string().min(1, "شناسه تصویر الزامی است"),
    alt: z.string().max(200).default(""),
});

const productVariantSchema = z.object({
    sku: z.string().trim().min(1, "کد محصول الزامی است"),
    color: z.string().trim().min(1, "انتخاب رنگ الزامی است"),
    colorCode: z.string().optional(),
    size: z.string().trim().optional(),
    stock: z.coerce.number().int().min(0, "موجودی نمی‌تواند منفی باشد"),
    isActive: z.boolean().default(true),
});

export const createProductSchema = z
    .object({
        name: z.string().trim().min(2, "نام محصول حداقل ۲ کاراکتر باشد").max(150),
        slug: z.string().trim().min(2).max(150),
        description: z.string().trim().min(10, "توضیحات محصول حداقل ۱۰ کاراکتر باشد"),
        category: z.string().regex(/^[0-9a-fA-F]{24}$/, "دسته‌بندی معتبر نیست"),
        price: z.coerce.number().positive("قیمت باید بیشتر از صفر باشد"),
        compareAtPrice: z.coerce.number().positive().optional(),
        images: z.array(productImageSchema).min(1, "حداقل یک تصویر لازم است"),
        variants: z.array(productVariantSchema).min(1, "حداقل یک تنوع لازم است"),
        isActive: z.boolean().default(true),
        isFeatured: z.boolean().default(false),
    })
    .superRefine((data, ctx) => {
        if (
            data.compareAtPrice !== undefined &&
            data.compareAtPrice <= data.price
        ) {
            ctx.addIssue({
                code: "custom",
                path: ["compareAtPrice"],
                message: "قیمت قبل از تخفیف باید بیشتر از قیمت فعلی باشد",
            });
        }

        const skus = data.variants.map((variant) => variant.sku);
        if (new Set(skus).size !== skus.length) {
            ctx.addIssue({
                code: "custom",
                path: ["variants"],
                message: "کد SKU هر تنوع باید منحصربه‌فرد باشد",
            });
        }

        const combinations = data.variants.map(
            (variant) => `${variant.color.trim()}-${variant.size?.trim() ?? ""}`
        );

        if (new Set(combinations).size !== combinations.length) {
            ctx.addIssue({
                code: "custom",
                path: ["variants"],
                message: "ترکیب رنگ و سایز تکراری مجاز نیست",
            });
        }
    });

export type CreateProductInput = z.infer<typeof createProductSchema>;
