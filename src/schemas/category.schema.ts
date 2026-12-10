
import { z } from "zod";

export const createCategorySchema = z.object({
    name: z
        .string()
        .trim()
        .min(2, "نام دسته‌بندی حداقل ۲ کاراکتر باشد")
        .max(100),

    slug: z
        .string()
        .trim()
        .min(2, "شناسه دسته‌بندی الزامی است")
        .max(100)
        .regex(
            /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
            "شناسه باید انگلیسی و با خط تیره جدا شده باشد"
        ),

    description: z
        .string()
        .trim()
        .max(500)
        .optional(),

    image: z
        .union([z.url("آدرس تصویر معتبر نیست"), z.literal("")])
        .optional(),

    isActive: z.boolean().default(true),

    sortOrder: z.coerce
        .number()
        .int()
        .min(0, "ترتیب نمایش نمی‌تواند منفی باشد")
        .default(0),
});

export type CreateCategoryInput = z.infer<
    typeof createCategorySchema
>;
