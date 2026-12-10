
import mongoose, { Schema, models, model } from "mongoose";

export type OrderStatus =
    | "pending"
    | "processing"
    | "shipped"
    | "delivered"
    | "cancelled";

export type PaymentStatus =
    | "pending"
    | "paid"
    | "failed"
    | "refunded";

export interface IOrderItem {
    product: mongoose.Types.ObjectId;
    productName: string;
    productSlug: string;
    image: string;
    variantSku: string;
    color: string;
    colorCode?: string;
    size?: string;
    quantity: number;
    unitPrice: number;
    totalPrice: number;
}

export interface IShippingAddress {
    fullName: string;
    phone: string;
    province: string;
    city: string;
    address: string;
    postalCode: string;
}

export interface IOrder {
    orderNumber: string;
    customer: {
        fullName: string;
        phone: string;
        email?: string;
    };
    shippingAddress: IShippingAddress;
    items: IOrderItem[];
    subtotal: number;
    shippingCost: number;
    discount: number;
    totalPrice: number;
    status: OrderStatus;
    payment: {
        status: PaymentStatus;
        gateway?: string;
        transactionId?: string;
        paidAt?: Date;
    };
    note?: string;
}

const orderItemSchema = new Schema<IOrderItem>(
    {
        product: {
            type: Schema.Types.ObjectId,
            ref: "Product",
            required: true,
        },
        productName: {
            type: String,
            required: true,
            trim: true,
        },
        productSlug: {
            type: String,
            required: true,
        },
        image: {
            type: String,
            default: "",
        },
        variantSku: {
            type: String,
            required: true,
        },
        color: {
            type: String,
            required: true,
        },
        colorCode: String,
        size: String,
        quantity: {
            type: Number,
            required: true,
            min: 1,
        },
        unitPrice: {
            type: Number,
            required: true,
            min: 0,
        },
        totalPrice: {
            type: Number,
            required: true,
            min: 0,
        },
    },
    { _id: false }
);

const shippingAddressSchema = new Schema<IShippingAddress>(
    {
        fullName: { type: String, required: true, trim: true },
        phone: { type: String, required: true, trim: true },
        province: { type: String, required: true, trim: true },
        city: { type: String, required: true, trim: true },
        address: { type: String, required: true, trim: true },
        postalCode: { type: String, required: true, trim: true },
    },
    { _id: false }
);

const orderSchema = new Schema<IOrder>(
    {
        orderNumber: {
            type: String,
            required: true,
            unique: true,
            trim: true,
        },
        customer: {
            fullName: { type: String, required: true, trim: true },
            phone: { type: String, required: true, trim: true },
            email: { type: String, trim: true, lowercase: true },
        },
        shippingAddress: {
            type: shippingAddressSchema,
            required: true,
        },
        items: {
            type: [orderItemSchema],
            required: true,
            validate: {
                validator: (items: IOrderItem[]) => items.length > 0,
                message: "سفارش باید حداقل یک محصول داشته باشد.",
            },
        },
        subtotal: { type: Number, required: true, min: 0 },
        shippingCost: { type: Number, default: 0, min: 0 },
        discount: { type: Number, default: 0, min: 0 },
        totalPrice: { type: Number, required: true, min: 0 },
        status: {
            type: String,
            enum: ["pending", "processing", "shipped", "delivered", "cancelled"],
            default: "pending",
        },
        payment: {
            status: {
                type: String,
                enum: ["pending", "paid", "failed", "refunded"],
                default: "pending",
            },
            gateway: String,
            transactionId: String,
            paidAt: Date,
        },
        note: {
            type: String,
            trim: true,
            maxlength: 1000,
        },
    },
    { timestamps: true }
);

const Order = models.Order || model<IOrder>("Order", orderSchema);

export default Order;
