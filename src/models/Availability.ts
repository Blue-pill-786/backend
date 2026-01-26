import { Schema, model, Types } from "mongoose";

const availabilitySchema = new Schema(
  {
    providerId: {
      type: Types.ObjectId,
      ref: "User",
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
    note: {
      type: String
    }
  },
  { timestamps: true }
);

availabilitySchema.index({ providerId: 1, startTime: 1, endTime: 1 });

export const Availability = model("Availability", availabilitySchema);
