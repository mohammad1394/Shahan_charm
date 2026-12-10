
import { connectDB } from "@/lib/db";
import Category from "@/models/category";
import type { CreateCategoryInput } from "@/schemas/category.schema";

export async function findAllCategories() {
    await connectDB();

    return Category.find()
        .sort({ sortOrder: 1, createdAt: -1 })
        .lean();
}

export async function findActiveCategories() {
    await connectDB();

    return Category.find({ isActive: true })
        .sort({ sortOrder: 1 })
        .lean();
}

export async function findCategoryById(id: string) {
    await connectDB();

    return Category.findById(id).lean();
}

export async function findCategoryBySlug(slug: string) {
    await connectDB();

    return Category.findOne({ slug }).lean();
}

export async function createCategory(data: CreateCategoryInput) {
    await connectDB();

    return Category.create(data);
}

export async function updateCategory(
    id: string,
    data: Partial<CreateCategoryInput>
) {
    await connectDB();

    return Category.findByIdAndUpdate(id, data, {
        new: true,
        runValidators: true,
    });
}

export async function deleteCategory(id: string) {
    await connectDB();

    return Category.findByIdAndDelete(id);
}
