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
    }
  },
  { timestamps: true }
);

export const Availability = model("Availability", availabilitySchema);
