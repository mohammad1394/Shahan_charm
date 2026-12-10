
import {
    createCategory,
    deleteCategory,
    findAllCategories,
    findCategoryById,
    findCategoryBySlug,
    updateCategory,
} from "@/repositories/category.repository";

import { findAllProducts } from "@/repositories/product.repository";

import {
    createCategorySchema,
    type CreateCategoryInput,
} from "@/schemas/category.schema";

export async function getCategories() {
    return findAllCategories();
}

export async function getCategoryById(id: string) {
    const category = await findCategoryById(id);

    if (!category) {
        throw new Error("دسته‌بندی موردنظر پیدا نشد");
    }

    return category;
}

export async function createCategoryService(input: unknown) {
    const result = createCategorySchema.safeParse(input);

    if (!result.success) {
        throw new Error(result.error.issues[0]?.message ?? "اطلاعات نامعتبر است");
    }

    const existingCategory = await findCategoryBySlug(result.data.slug);

    if (existingCategory) {
        throw new Error("این شناسه دسته‌بندی قبلاً ثبت شده است");
    }

    return createCategory(result.data);
}

export async function updateCategoryService(
    id: string,
    input: Partial<CreateCategoryInput>
) {
    const category = await findCategoryById(id);

    if (!category) {
        throw new Error("دسته‌بندی موردنظر پیدا نشد");
    }

    if (input.slug && input.slug !== category.slug) {
        const existingCategory = await findCategoryBySlug(input.slug);

        if (existingCategory) {
            throw new Error("این شناسه دسته‌بندی قبلاً ثبت شده است");
        }
    }

    return updateCategory(id, input);
}

export async function deleteCategoryService(id: string) {
    const category = await findCategoryById(id);

    if (!category) {
        throw new Error("دسته‌بندی موردنظر پیدا نشد");
    }

    const result = await findAllProducts(
        { category: id, limit: 1 },
        true
    );

    if (result.pagination.total > 0) {
        throw new Error(
            "این دسته‌بندی دارای محصول است و امکان حذف آن وجود ندارد"
        );
    }

    return deleteCategory(id);
}
