import { QueryFilter, Types } from "mongoose";

import { connectDB } from "@/lib/db";
import Product from "@/models/product";
import type { IProduct } from "@/models/product";


interface ProductFilters {
    search?: string;
    category?: string;
    minPrice?: number;
    maxPrice?: number;
    isFeatured?: boolean;
    page?: number;
    limit?: number;
    sort?: "newest" | "price_asc" | "price_desc";
}

export async function findAllProducts(
    filters: ProductFilters = {},
    includeInactive = false
) {
    await connectDB();

    const {
        search,
        category,
        minPrice,
        maxPrice,
        isFeatured,
        page = 1,
        limit = 12,
        sort = "newest",
    } = filters;

    const query: QueryFilter<IProduct> = {};

    if (!includeInactive) {
        query.isActive = true;
    }

    if (search?.trim()) {
        query.name = {
            $regex: search.trim(),
            $options: "i",
        };
    }

    if (category && Types.ObjectId.isValid(category)) {
        query.category = category;
    }

    if (minPrice !== undefined || maxPrice !== undefined) {
        const priceFilter: {
            $gte?: number;
            $lte?: number;
        } = {};

        if (minPrice !== undefined) {
            priceFilter.$gte = minPrice;
        }

        if (maxPrice !== undefined) {
            priceFilter.$lte = maxPrice;
        }

        query.price = priceFilter;
    }

    if (isFeatured !== undefined) {
        query.isFeatured = isFeatured;
    }

    const sortOptions: Record<
        "newest" | "price_asc" | "price_desc",
        Record<string, 1 | -1>
    > = {
        newest: { createdAt: -1 },
        price_asc: { price: 1 },
        price_desc: { price: -1 },
    };

    const currentPage = Math.max(1, page);
    const currentLimit = Math.min(50, Math.max(1, limit));
    const skip = (currentPage - 1) * currentLimit;

    const [products, total] = await Promise.all([
        Product.find(query)
            .populate("category", "name slug")
            .sort(sortOptions[sort])
            .skip(skip)
            .limit(currentLimit)
            .lean(),

        Product.countDocuments(query),
    ]);

    return {
        products,
        pagination: {
            total,
            page: currentPage,
            limit: currentLimit,
            totalPages: Math.ceil(total / currentLimit),
            hasNextPage: currentPage * currentLimit < total,
            hasPrevPage: currentPage > 1,
        },
    };
}

export async function findActiveFeaturedProducts(limit = 8) {
    await connectDB();

    return Product.find({
        isActive: true,
        isFeatured: true,
    })
        .populate("category", "name slug")
        .sort({ createdAt: -1 })
        .limit(Math.min(50, Math.max(1, limit)))
        .lean();
}

export async function findProductById(id: string) {
    await connectDB();

    if (!Types.ObjectId.isValid(id)) {
        return null;
    }

    return Product.findById(id)
        .populate("category", "name slug")
        .lean();
}

export async function findProductBySlug(slug: string) {
    await connectDB();

    return Product.findOne({
        slug,
        isActive: true,
    })
        .populate("category", "name slug")
        .lean();
}

export async function findProductBySlugForAdmin(slug: string) {
    await connectDB();

    return Product.findOne({ slug })
        .populate("category", "name slug")
        .lean();
}

export async function findProductBySku(sku: string) {
    await connectDB();

    return Product.findOne({
        "variants.sku": sku,
    }).lean();
}
