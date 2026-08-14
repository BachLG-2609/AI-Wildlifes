import express from "express";
import * as favouriteParkController from "../controllers/favouriteParkController.js";

const router = express.Router();

router.get("/favorites/:userId", favouriteParkController.getFavoriteParks);

router.post("/:parkId/favorite", favouriteParkController.addFavoritePark);

router.delete("/:parkId/favorite", favouriteParkController.deleteFavoritePark);

export default router;
