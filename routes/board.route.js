import express from "express";
// Import controller functions
import { board } from "../controllers/board.controller.js";
const router = express.Router();

router.get("/test", board);


export default router;