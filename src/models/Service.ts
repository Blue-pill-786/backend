import { Schema, model, Types } from "mongoose";

const serviceSchema = new Schema(
  {
    providerId: {
      type: Types.ObjectId,
      ref: "User",
      required: true
    },
    categoryId: {
      type: Types.ObjectId,
      ref: "Category",
      required: true
    },
    title: {
      type: String,
      required: true,
      trim: true
    },
    description: {
      type: String
    },
    price: {
      type: Number,
      required: true
    },
    durationMinutes: {
      type: Number,
      required: true
    },
    isActive: {
      type: Boolean,
      default: true
    }
  },
  { timestamps: true }
);

export const Service = model("Service", serviceSchema);
