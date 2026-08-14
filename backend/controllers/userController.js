import { User, toPublicUser } from "../models/userModel.js";

export async function getProfile(req, res) {
  const user = await User.findById(req.userId);
  if (!user) return res.status(404).json({ message: "User not found" });
  res.json(toPublicUser(user));
}

export async function updateProfile(req, res) {
  const { first_name, last_name, avatar, phone, country, email } = req.body;

  if (email) {
    const existing = await User.findByEmail(email);

    if (existing && existing.id !== req.userId) {
      return res.status(409).json({
        message: "Email already exists",
      });
    }
  }

  const updated = await User.updateById(req.userId, {
    ...(first_name && { first_name }),
    ...(last_name && { last_name }),
    ...(avatar && { avatar }),
    ...(phone && { phone }),
    ...(country && { country }),
    ...(email && { email: email.toLowerCase() }),
  });

  if (!updated) {
    return res.status(404).json({
      message: "User not found",
    });
  }

  res.json(toPublicUser(updated));
}
