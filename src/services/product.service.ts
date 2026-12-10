
import { Types } from "mongoose";

import Product from "@/models/product";

import {
    findCategoryById,
} from "@/repositories/category.repository";

import {
    createProductSchema,
    type CreateProductInput,
} from "@/schemas/product.schema";

import {
    findProductById,
    findProductBySlug,
    findProductBySku,
    findProductBySlugForAdmin,
} from "@/repositories/product.repository";

import { connectDB } from "@/lib/db";

export async function getProducts(filters = {}) {
    const { findAllProducts } = await import(
        "@/repositories/product.repository"
        );

    return findAllProducts(filters);
}

export async function getProductBySlug(slug: string) {
    const product = await findProductBySlug(slug);

    if (!product) {
        throw new Error("محصول موردنظر پیدا نشد");
    }

    return product;
}

export async function createProductService(input: unknown) {
    const result = createProductSchema.safeParse(input);

    if (!result.success) {
        throw new Error(
            result.error.issues[0]?.message ?? "اطلاعات محصول نامعتبر است"
        );
    }

    const data = result.data;

    const category = await findCategoryById(data.category);

    if (!category || !category.isActive) {
        throw new Error("دسته‌بندی انتخاب‌شده معتبر یا فعال نیست");
    }

    const existingProduct = await findProductBySlugForAdmin(data.slug);

    if (existingProduct) {
        throw new Error("این شناسه محصول قبلاً ثبت شده است");
    }

    await connectDB();

    const skus = data.variants.map((variant) => variant.sku);

    const existingSku = await Product.findOne({
        "variants.sku": { $in: skus },
    }).lean();

    if (existingSku) {
        throw new Error("یکی از کدهای SKU قبلاً استفاده شده است");
    }

    return Product.create(data);
}

export async function updateProductService(
    id: string,
    input: Partial<CreateProductInput>
) {
    if (!Types.ObjectId.isValid(id)) {
        throw new Error("شناسه محصول معتبر نیست");
    }

    const existingProduct = await findProductById(id);

    if (!existingProduct) {
        throw new Error("محصول موردنظر پیدا نشد");
    }

    if (input.category) {
        const category = await findCategoryById(input.category);

        if (!category || !category.isActive) {
            throw new Error("دسته‌بندی انتخاب‌شده معتبر یا فعال نیست");
        }
    }

    if (input.slug && input.slug !== existingProduct.slug) {
        const duplicate = await findProductBySlugForAdmin(input.slug);

        if (duplicate) {
            throw new Error("این شناسه محصول قبلاً ثبت شده است");
        }
    }

    return Product.findByIdAndUpdate(id, input, {
        new: true,
        runValidators: true,
    });
}

export async function deleteProductService(id: string) {
    if (!Types.ObjectId.isValid(id)) {
        throw new Error("شناسه محصول معتبر نیست");
    }

    const product = await findProductById(id);

    if (!product) {
        throw new Error("محصول موردنظر پیدا نشد");
    }

    await connectDB();

    return Product.findByIdAndUpdate(
        id,
        { isActive: false },
        { new: true }
    );
}
