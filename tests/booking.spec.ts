import request from "supertest";
import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";
import app from "../src/app"; // ensure app exports the express instance
import { signToken } from "../src/utils/jwt";
import { User } from "../src/models/User";
import { Service } from "../src/models/Service";
import { Availability } from "../src/models/Availability";
import { Booking } from "../src/models/Booking";

let mongoServer: MongoMemoryServer;

beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create();
  await mongoose.connect(mongoServer.getUri());
});

afterAll(async () => {
  await mongoose.disconnect();
  await mongoServer.stop();
});

afterEach(async () => {
  await mongoose.connection.db.dropDatabase();
});

test("prevents overlapping bookings", async () => {
  const provider = await User.create({ email: "prov@example.com", passwordHash: "x", role: "provider" });
  const customer = await User.create({ email: "cust@example.com", passwordHash: "x", role: "customer" });
  const service = await Service.create({ providerId: provider._id, categoryId: new mongoose.Types.ObjectId(), title: "S", price: 10, durationMinutes: 60 });
  await Availability.create({ providerId: provider._id, startTime: new Date("2026-02-01T08:00:00Z"), endTime: new Date("2026-02-01T18:00:00Z") });

  const customerToken = signToken({ id: customer._id, role: customer.role });

  // First booking - should succeed
  const res1 = await request(app)
    .post("/bookings")
    .set("Authorization", `Bearer ${customerToken}`)
    .send({
      providerId: provider._id,
      serviceId: service._id,
      startTime: "2026-02-01T09:00:00Z",
      endTime: "2026-02-01T10:00:00Z"
    });

  expect(res1.status).toBe(201);

  // Create an accepted booking to simulate provider acceptance (or mark the first booking as accepted)
  await Booking.findByIdAndUpdate(res1.body._id, { status: "accepted" });

  // Overlapping booking - should be rejected with 409
  const res2 = await request(app)
    .post("/bookings")
    .set("Authorization", `Bearer ${customerToken}`)
    .send({
      providerId: provider._id,
      serviceId: service._id,
      startTime: "2026-02-01T09:30:00Z",
      endTime: "2026-02-01T10:30:00Z"
    });

  expect(res2.status).toBe(409);
});
