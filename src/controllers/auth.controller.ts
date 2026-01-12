import { Request, Response } from "express";
import { User } from "../models/User";
import { hashPassword, comparePassword } from "../utils/hash";
import { signToken } from "../utils/jwt";
import { AuthRequest } from "../middlewares/auth.middleware";

export const register = async (req: Request, res: Response) => {
  const { email, password, role } = req.body;

  if (!email || !password || !role) {
    return res.status(400).json({ message: "Missing fields" });
  }

  const exists = await User.findOne({ email });
  if (exists) {
    return res.status(400).json({ message: "User already exists" });
  }

  const passwordHash = await hashPassword(password);

  const avatar = `https://ui-avatars.com/api/?name=${encodeURIComponent(
    email.split("@")[0]
  )}&background=random`;

  const user = await User.create({
    email,
    passwordHash,
    role,
    avatar
  });

  const token = signToken({ id: user._id, role: user.role });

  res.status(201).json({ token });
};


export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const valid = await comparePassword(password, user.passwordHash);
  if (!valid) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const token = signToken({ id: user._id, role: user.role });
  res.json({ token });
};

export const me = async (req: AuthRequest, res: Response) => {
  const user = await User.findById(req.user.id).select("-passwordHash");
  res.json(user);
};
