
import { Request, Response } from "express";
import { Service } from "../models/Service";
import { Category } from "../models/Category";
import { AuthRequest } from "../middlewares/auth.middleware";

export const createService = async (req: AuthRequest, res: Response) => {
  const { title, description, price, durationMinutes, categoryId } = req.body;

  if (!title || !price || !durationMinutes || !categoryId) {
    return res.status(400).json({ message: "Missing fields" });
  }

  const category = await Category.findById(categoryId);
  if (!category || !category.isActive) {
    return res.status(400).json({ message: "Invalid category" });
  }

  const service = await Service.create({
    providerId: req.user.id,
    categoryId,
    title,
    description,
    price,
    durationMinutes
  });

  res.status(201).json(service);
};

export const getServices = async (_req: Request, res: Response) => {
  const services = await Service.find({ isActive: true })
    .populate("categoryId", "name")
    .populate("providerId", "email avatar");

  res.json(services);
};
