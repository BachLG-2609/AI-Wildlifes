import { User, toPublicUser } from "../models/userModel.js";
import { getRecommendedParks } from "../models/recommendationModel.js";

export async function getRecommendations(req, res) {
  const user = await User.findById(req.userId);
  if (!user) return res.status(404).json({ message: "User not found" });

  const results = scoreParksForPreferences(user.preferences);
  res.json({
    preferences: user.preferences,
    recommendations: results.map(({ park, reasons }) => ({
      id: park.id,
      name: park.name,
      province: park.province,
      reasons,
    })),
  });
}
