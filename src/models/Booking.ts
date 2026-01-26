import { Schema, model, Types } from "mongoose";

const bookingSchema = new Schema(
  {
    customerId: {
      type: Types.ObjectId,
      ref: "User",
      required: true
    },
    providerId: {
      type: Types.ObjectId,
      ref: "User",
      required: true
    },
    serviceId: {
      type: Types.ObjectId,
      ref: "Service",
      required: true
    },
    startTime: {
      type: Date,
      required: true
    },
    endTime: {
      type: Date,
      required: true
    },
    status: {
      type: String,
      enum: ["requested", "accepted", "rejected", "completed", "cancelled"],
      default: "requested"
    }
  },
  { timestamps: true }
);

bookingSchema.index({ providerId: 1, startTime: 1, endTime: 1 });

export const Booking = model("Booking", bookingSchema);
