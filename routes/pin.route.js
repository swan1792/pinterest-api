import express from "express";
// Import controller functions
import { getPins } from "../controllers/pin.controller.js";
const router = express.Router();

router.get("/", getPins);


export default router;