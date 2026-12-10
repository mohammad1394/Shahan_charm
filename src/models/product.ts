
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
    size?: string;
    stock: number;
    isActive: boolean;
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
    { _id: false }
);

const productVariantSchema = new Schema<IProductVariant>(
    {
        sku: {
            type: String,
            required: true,
            trim: true,
        },
        color: {
            type: String,
            required: true,
            trim: true,
        },
        colorCode: {
            type: String,
            trim: true,
        },
        size: {
            type: String,
            trim: true,
            default: undefined,
        },
        stock: {
            type: Number,
            default: 0,
            min: 0,
        },
        isActive: {
            type: Boolean,
            default: true,
        },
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
            required: true,
            validate: {
                validator: (variants: IProductVariant[]) =>
                    variants.length > 0,
                message: "هر محصول باید حداقل یک تنوع داشته باشد.",
            },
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
    models.Product || model<IProduct>("Product", productSchema);

export default Product;
