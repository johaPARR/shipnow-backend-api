
import mongoose from "mongoose";
import {
    ORDER_STATUS,
    ORDER_PRIORITY
} from "../constants/index.js";

const orderSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        items: {
            type: [
                {
                    productName: {
                        type: String,
                        required: true,
                        trim: true
                    },

                    quantity: {
                        type: Number,
                        required: true,
                        min: 1
                    },

                    unitPrice: {
                        type: Number,
                        required: true,
                        min: 0
                    }
                }
            ],
            required: true,
            validate: {
                validator: (items) => items.length > 0,
                message: "An order must contain at least one item."
            }
        },

        total: {
            type: Number,
            required: true,
            min: 0
        },

        status: {
            type: String,
            enum: Object.values(ORDER_STATUS),
            default: ORDER_STATUS.PENDING
        },

        priority: {
            type: String,
            enum: Object.values(ORDER_PRIORITY),
            default: ORDER_PRIORITY.MEDIUM
        }
    },
    {
        timestamps: true
    }
);

const Order = mongoose.model("Order", orderSchema);

export default Order;
