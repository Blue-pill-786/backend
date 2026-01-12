import { Schema, model } from "mongoose";

const userSchema = new Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true
    },
    passwordHash: {
      type: String,
      required: true
    },
    role: {
      type: String,
      enum: ["customer", "provider"],
      required: true
    },
    avatar: {
      type: String,
      default: "https://ui-avatars.com/api/?name=User&background=random"
    }
  },
  { timestamps: true }
);

export const User = model("User", userSchema);
