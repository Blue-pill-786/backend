import mongoose from "mongoose";
import { Category } from "../src/models/Category";
import dotenv from "dotenv";

dotenv.config();

const categories = [
  "Plumber",
  "Electrician",
  "Cleaner",
  "Maid",
  "Driver",
  "Gardener",
  "Handyman",
  "Helper",
  "Painter",
  "Carpenter",
  "Tutor",
  "Appliance Repair"
];

async function seed() {
  await mongoose.connect(process.env.MONGO_URI!);

  for (const name of categories) {
    await Category.updateOne(
      { name },
      { $setOnInsert: { name } },
      { upsert: true }
    );
  }

  console.log("Categories seeded");
  process.exit(0);
}

seed();
