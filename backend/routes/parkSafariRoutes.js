import express from "express";
import * as parkSafariController from "../controllers/parkSafariController.js";

const router = express.Router();

router.get("/safari-types", parkSafariController.getAllSafariTypes);

router.get("/:parkId/safaris", parkSafariController.getParkSafaris);

router.post("/:parkId/safaris", parkSafariController.createParkSafari);

router.delete(
  "/:parkId/safaris/:safariId",
  parkSafariController.deleteParkSafari,
);

export default router;
