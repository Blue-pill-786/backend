import { Response } from "express";
import { Booking } from "../models/Booking";
import { AuthRequest } from "../middlewares/auth.middleware";

export const providerDashboard = async (req: AuthRequest, res: Response) => {
  const providerId = req.user.id;

  const totalBookings = await Booking.countDocuments({ providerId });
  const completedJobs = await Booking.countDocuments({
    providerId,
    status: "completed"
  });

  const upcomingBookings = await Booking.find({
    providerId,
    status: { $in: ["requested", "accepted"] }
  })
    .populate("customerId", "email avatar")
    .populate("serviceId", "title")
    .sort({ startTime: 1 });

  res.json({
    totalBookings,
    completedJobs,
    upcomingBookings
  });
};
