import express from "express";
import { getArrivalsForStopController, getPositionForLineController, getVeiclesController } from "../controllers/veicle.controller.js";

const router = express.Router()

router.get("/", getVeiclesController);
router.get("/:stopId", getArrivalsForStopController);
router.get("/line/:lineId", getPositionForLineController)

export default router;
