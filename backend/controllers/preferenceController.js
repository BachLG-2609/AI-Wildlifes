import { User, toPublicUser } from "../models/userModel.js";

export async function updatePreferences(req, res) {
  const { interests, season, climate, safariType } = req.body;
  const updated = await User.updateById(req.userId, {
    preferences: {
      ...(interests !== undefined && { interests }),
      ...(season !== undefined && { season }),
      ...(climate !== undefined && { climate }),
      ...(safariType !== undefined && { safariType }),
    },
  });
  if (!updated) return res.status(404).json({ message: "User not found" });
  res.json(toPublicUser(updated));
}
