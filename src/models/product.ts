import mongoose, { Schema, models, model } from "mongoose";

export interface IProductImage {
    url: string;
    publicId: string;
    alt: string;
}

export interface IProductVariant {
    sku: string;
    color: string;
    colorCode?: string;
    stock: number;
}

export interface IProduct {
    name: string;
    slug: string;
    description: string;
    category: mongoose.Types.ObjectId;
    price: number;
    compareAtPrice?: number;
    images: IProductImage[];
    variants: IProductVariant[];
    stock: number;
    sku: string;
    isActive: boolean;
    isFeatured: boolean;
}

const productImageSchema = new Schema<IProductImage>(
    {
        url: {
            type: String,
            required: true,
        },

        publicId: {
            type: String,
            required: true,
        },

        alt: {
            type: String,
            default: "",
        },
    },
    {
        _id: false,
    }
);

const productVariantSchema = new Schema<IProductVariant>(
    {
        sku: {
            type: String,
            trim: true,
        },

        color: {
            type: String,
            trim: true,
        },

        colorCode: {
            type: String,
            trim: true,
        },

        stock: {
            type: Number,
            default: 0,
            min: 0,
        },
    },
    {
        _id: true,
    }
);

const productSchema = new Schema<IProduct>(
    {
        name: {
            type: String,
            required: true,
            trim: true,
            maxlength: 150,
        },

        slug: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
        },

        description: {
            type: String,
            required: true,
            trim: true,
        },

        category: {
            type: Schema.Types.ObjectId,
            ref: "Category",
            required: true,
        },

        price: {
            type: Number,
            required: true,
            min: 0,
        },

        compareAtPrice: {
            type: Number,
            min: 0,
        },

        images: {
            type: [productImageSchema],
            default: [],
        },

        variants: {
            type: [productVariantSchema],
            default: [],
        },

        stock: {
            type: Number,
            default: 0,
            min: 0,
        },

        sku: {
            type: String,
            trim: true,
        },

        isActive: {
            type: Boolean,
            default: true,
        },

        isFeatured: {
            type: Boolean,
            default: false,
        },
    },
    {
        timestamps: true,
    }
);

const Product =
    models.Product ||
    model<IProduct>("Product", productSchema);

export default Product;