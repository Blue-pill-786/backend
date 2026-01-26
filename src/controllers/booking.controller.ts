import { Response, NextFunction } from "express";
import { Booking } from "../models/Booking";
import { Availability } from "../models/Availability";
import { AuthRequest } from "../middlewares/auth.middleware";

export const createBooking = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { providerId, serviceId, startTime, endTime } = req.body;

    if (!providerId || !serviceId || !startTime || !endTime) {
      return res.status(400).json({ message: "Missing fields" });
    }

    const s = new Date(startTime);
    const e = new Date(endTime);

    if (isNaN(s.getTime()) || isNaN(e.getTime()) || s >= e) {
      return res.status(400).json({ message: "Invalid startTime or endTime" });
    }

    const available = await Availability.findOne({
      providerId,
      startTime: { $lte: s },
      endTime: { $gte: e }
    });

    if (!available) {
      return res.status(400).json({ message: "Provider not available" });
    }

    const conflict = await Booking.findOne({
      providerId,
      status: { $in: ["accepted"] },
      $or: [
        {
          startTime: { $lt: e },
          endTime: { $gt: s }
        }
      ]
    });

    if (conflict) {
      return res.status(409).json({ message: "Time slot already booked" });
    }

    const booking = await Booking.create({
      customerId: req.user.id,
      providerId,
      serviceId,
      startTime: s,
      endTime: e
    });

    res.status(201).json(booking);
  } catch (err) {
    next(err);
  }
};
