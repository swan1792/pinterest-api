import express from "express";
// Import controller functions
import { comment } from "../controllers/comment.controller.js";
const router = express.Router();

router.get("/test", comment);


export default router;