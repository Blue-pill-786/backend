import { Response } from "express";
import { Booking } from "../models/Booking";
import { Availability } from "../models/Availability";
import { AuthRequest } from "../middlewares/auth.middleware";

export const createBooking = async (req: AuthRequest, res: Response) => {
  const { providerId, serviceId, startTime, endTime } = req.body;

  if (!providerId || !serviceId || !startTime || !endTime) {
    return res.status(400).json({ message: "Missing fields" });
  }

  const available = await Availability.findOne({
    providerId,
    startTime: { $lte: new Date(startTime) },
    endTime: { $gte: new Date(endTime) }
  });

  if (!available) {
    return res.status(400).json({ message: "Provider not available" });
  }

  const conflict = await Booking.findOne({
    providerId,
    status: { $in: ["accepted"] },
    $or: [
      { startTime: { $lt: endTime }, endTime: { $gt: startTime } }
    ]
  });

  if (conflict) {
    return res.status(400).json({ message: "Time slot already booked" });
  }

  const booking = await Booking.create({
    customerId: req.user.id,
    providerId,
    serviceId,
    startTime,
    endTime
  });

  res.status(201).json(booking);
};

export const acceptBooking = async (req: AuthRequest, res: Response) => {
  const booking = await Booking.findById(req.params.id);

  if (!booking) {
    return res.status(404).json({ message: "Booking not found" });
  }

  if (booking.providerId.toString() !== req.user.id) {
    return res.status(403).json({ message: "Forbidden" });
  }

  booking.status = "accepted";
  await booking.save();

  res.json(booking);
};
export const cancelBooking = async (req: AuthRequest, res: Response) => {
  const booking = await Booking.findById(req.params.id);

  if (!booking) {
    return res.status(404).json({ message: "Booking not found" });
  }

  // Only customer or provider involved can cancel
  if (
    booking.customerId.toString() !== req.user.id &&
    booking.providerId.toString() !== req.user.id
  ) {
    return res.status(403).json({ message: "Forbidden" });
  }

  if (booking.status === "completed") {
    return res.status(400).json({ message: "Completed bookings cannot be cancelled" });
  }

  booking.status = "cancelled";
  await booking.save();

  res.json(booking);
};

export const getMyBookings = async (req: AuthRequest, res: Response) => {
  const bookings = await Booking.find({
    $or: [
      { customerId: req.user.id },
      { providerId: req.user.id }
    ]
  })
    .populate("serviceId", "title price")
    .populate("providerId", "email avatar")
    .populate("customerId", "email avatar")
    .sort({ createdAt: -1 });

  res.json(bookings);
};
