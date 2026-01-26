import dotenv from "dotenv";
dotenv.config();

const missing: string[] = [];
if (!process.env.MONGO_URI) missing.push("MONGO_URI");
if (!process.env.JWT_SECRET) missing.push("JWT_SECRET");

if (missing.length) {
  console.error("Missing required environment variables:", missing.join(", ")); 
  process.exit(1);
}

export const env = {
  PORT: Number(process.env.PORT) || 4000,
  MONGO_URI: process.env.MONGO_URI as string,
  JWT_SECRET: process.env.JWT_SECRET as string
};
