import express from "express";
import { createProject, getProjects,getProjectMembers, addMemberByEmail } from "../controllers/project.controller.js";
import { protect } from "../middlewares/auth.middleware.js";
import { authorizeRoles } from "../middlewares/role.middleware.js";


const router = express.Router();

router.post("/create", protect,authorizeRoles("admin"), createProject);
router.get("/read", protect, getProjects);
router.post("/add-member/:projectId", protect, addMemberByEmail);
router.get("/all-project-members/:projectId", protect, getProjectMembers);


export default router;