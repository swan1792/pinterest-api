import express from "express";
// Import controller functions
import { pin } from "../controllers/pin.controller.js";
const router = express.Router();

router.get("/test", pin);


export default router;