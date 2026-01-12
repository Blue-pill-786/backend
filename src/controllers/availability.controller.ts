import { Response } from "express";
import { Availability } from "../models/Availability";
import { AuthRequest } from "../middlewares/auth.middleware";

export const addAvailability = async (req: AuthRequest, res: Response) => {
  const { startTime, endTime } = req.body;

  if (!startTime || !endTime) {
    return res.status(400).json({ message: "Missing fields" });
  }

  if (new Date(startTime) >= new Date(endTime)) {
    return res.status(400).json({ message: "Invalid time range" });
  }

  const slot = await Availability.create({
    providerId: req.user.id,
    startTime,
    endTime
  });

  res.status(201).json(slot);
};

export const getProviderAvailability = async (req: any, res: Response) => {
  const { providerId } = req.params;

  const slots = await Availability.find({ providerId }).sort({ startTime: 1 });
  res.json(slots);
};
