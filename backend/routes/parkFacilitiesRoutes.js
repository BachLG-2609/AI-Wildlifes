import express from "express";

import {
  getAllFacilities,
  getFacilityById,
  getFacilitiesByParkId,
  createFacility,
  updateFacility,
  deleteFacility,
} from "../controllers/parkFacilitiesController.js";

const router = express.Router();

router.get("/", getAllFacilities);

router.get("/:id", getFacilityById);

router.get("/park/:parkId", getFacilitiesByParkId);

router.post("/", createFacility);

router.put("/:id", updateFacility);

router.delete("/:id", deleteFacility);

export default router;
