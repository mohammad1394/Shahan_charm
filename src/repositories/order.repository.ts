
import { connectDB } from "@/lib/db";
import Order from "@/models/order";
import type { OrderStatus } from "@/models/order";

interface OrderFilters {
    search?: string;
    status?: OrderStatus;
    page?: number;
    limit?: number;
}

export async function findAllOrders(
    filters: OrderFilters = {}
) {
    await connectDB();

    const {
        search,
        status,
        page = 1,
        limit = 10,
    } = filters;

    const query: Record<string, unknown> = {};

    if (search?.trim()) {
        const searchValue = search.trim();

        query.$or = [
            { orderNumber: { $regex: searchValue, $options: "i" } },
            { "customer.fullName": { $regex: searchValue, $options: "i" } },
            { "customer.phone": { $regex: searchValue, $options: "i" } },
        ];
    }

    if (status) {
        query.status = status;
    }

    const currentPage = Math.max(1, page);
    const currentLimit = Math.min(50, Math.max(1, limit));
    const skip = (currentPage - 1) * currentLimit;

    const [orders, total] = await Promise.all([
        Order.find(query)
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(currentLimit)
            .lean(),

        Order.countDocuments(query),
    ]);

    return {
        orders,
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

export async function findOrderById(id: string) {
    await connectDB();

    return Order.findById(id).lean();
}

export async function findOrderByNumber(orderNumber: string) {
    await connectDB();

    return Order.findOne({ orderNumber }).lean();
}

export async function findCustomerOrders(phone: string) {
    await connectDB();

    return Order.find({
        "customer.phone": phone,
    })
        .sort({ createdAt: -1 })
        .lean();
}

export async function createOrder(data: Record<string, unknown>) {
    await connectDB();

    return Order.create(data);
}

export async function updateOrderStatus(
    id: string,
    status: OrderStatus
) {
    await connectDB();

    return Order.findByIdAndUpdate(
        id,
        { status },
        {
            new: true,
            runValidators: true,
        }
    );
}
