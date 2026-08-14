import express from "express";
import * as parkController from "../controllers/parkController.js";

const router = express.Router();

router.get("/", parkController.getAllParks);

router.get("/:id", parkController.getParkById);

router.post("/", parkController.createPark);

router.put("/:id", parkController.updatePark);

router.delete("/:id", parkController.deletePark);

export default router;
