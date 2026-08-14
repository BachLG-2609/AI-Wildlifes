import express from "express";
import * as parkClimateController from "../controllers/parkClimateController.js";

const router = express.Router();

router.get("/:parkId/climate", parkClimateController.getParkClimate);
router.post("/:parkId/climate", parkClimateController.createParkClimate);
router.put(
  "/:parkId/climate/:climateId",
  parkClimateController.updateParkClimate,
);
router.delete(
  "/:parkId/climate/:climateId",
  parkClimateController.deleteParkClimate,
);
router.put("/:parkId/climate", parkClimateController.updateParkClimate);
router.delete("/:parkId/climate", parkClimateController.deleteParkClimate);

export default router;
