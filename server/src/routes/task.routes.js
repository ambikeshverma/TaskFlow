import express from "express";
import { createTask, getTasksByProject,getTasksByUser,addCommit } from "../controllers/task.controller.js";
import { protect } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.post("/create", protect, createTask);
router.get("/user", protect, getTasksByUser);
router.get("/:projectId", protect, getTasksByProject);
router.post("/:taskId/commit", protect, addCommit);

export default router;