
import { z } from "zod";

const orderItemSchema = z.object({
    product: z.string().regex(/^[0-9a-fA-F]{24}$/, "شناسه محصول معتبر نیست"),
    variantSku: z.string().trim().min(1, "تنوع محصول مشخص نشده است"),
    quantity: z.coerce.number().int().min(1, "تعداد باید حداقل یک باشد"),
});

const shippingAddressSchema = z.object({
    fullName: z.string().trim().min(3, "نام و نام خانوادگی معتبر نیست"),
    phone: z
        .string()
        .regex(/^09\d{9}$/, "شماره موبایل معتبر نیست"),
    province: z.string().trim().min(2, "استان را وارد کنید"),
    city: z.string().trim().min(2, "شهر را وارد کنید"),
    address: z.string().trim().min(10, "آدرس کامل‌تری وارد کنید"),
    postalCode: z
        .string()
        .regex(/^\d{10}$/, "کد پستی باید ۱۰ رقم باشد"),
});

export const createOrderSchema = z.object({
    customer: z.object({
        fullName: z.string().trim().min(3, "نام مشتری معتبر نیست"),
        phone: z
            .string()
            .regex(/^09\d{9}$/, "شماره موبایل معتبر نیست"),
        email: z
            .email("ایمیل معتبر نیست")
            .optional()
            .or(z.literal("")),
    }),

    shippingAddress: shippingAddressSchema,

    items: z
        .array(orderItemSchema)
        .min(1, "سبد خرید خالی است"),

    note: z.string().trim().max(1000).optional(),
});

export type CreateOrderInput = z.infer<typeof createOrderSchema>;
