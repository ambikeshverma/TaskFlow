import Project from "../models/Project.js";
import User from "../models/User.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import mongoose from "mongoose";

export const createProject = asyncHandler(async (req, res) => {
  const { name, description,dueDate } = req.body;

  if (!name) {
    res.status(400);
    throw new Error("Project name is required");
  }
  const project = await Project.create({
    name,
    description,
    dueDate,
    owner: req.user._id,
  });

  res.status(201).json(project);
});

export const getProjects = asyncHandler(async (req, res) => {
  const projects = await Project.aggregate([
    {
      $match: {
        owner: new mongoose.Types.ObjectId(req.user._id),
      },
    },
    {
      $lookup: {
        from: "tasks", 
        localField: "_id",
        foreignField: "project",
        as: "tasks",
      },
    },

    {
      $addFields: {
        totalTasks: { $size: "$tasks" },

        completedTasks: {
          $size: {
            $filter: {
              input: "$tasks",
              as: "task",
              cond: { $eq: ["$$task.status", "done"] },
            },
          },
        },

        incompleteTasks: {
          $size: {
            $filter: {
              input: "$tasks",
              as: "task",
              cond: { $ne: ["$$task.status", "done"] },
            },
          },
        },
      },
    },
    {
      $lookup: {
        from: "users",
        localField: "members",
        foreignField: "_id",
        as: "members",
      },
    },

    {
      $project: {
        name: 1,
        owner: 1,
        description: 1,
        dueDate: 1,    
        createdAt: 1,
        members: {
          _id: 1,
          name: 1,
          email: 1,
        },
        totalTasks: 1,
        completedTasks: 1,
        incompleteTasks: 1,
      },
    },

    {
      $sort: { createdAt: -1 },
    },
  ]);

  res.status(200).json(projects);
});



export const addMemberByEmail = asyncHandler(async (req, res) => {
  const { projectId } = req.params; // projectId
  const { email } = req.body;
  if (!email) {
    res.status(400);
    throw new Error("Email is required");
  }
  const project = await Project.findById(projectId);
  if (!project) {
    res.status(404);
    throw new Error("Project not found");
  }
  if (
    project.owner.toString() !== req.user._id.toString() &&
    req.user.role !== "admin"
  ) {
    res.status(403);
    throw new Error("Not authorized to add members");
  }
  const user = await User.findOne({ email });
  if (!user) {
    res.status(404);
    throw new Error("User with this email not found");
  }
  const alreadyMember = project.members.includes(user._id);
  if (alreadyMember) {
    res.status(400);
    throw new Error("User already a member");
  }
  project.members.push(user._id);
  await project.save();

  res.status(200).json({
    message: "Member added successfully",
    member: {
      _id: user._id,
      name: user.name,
      email: user.email,
    },
  });
});

export const getProjectMembers = asyncHandler(async (req, res) => {
  const { projectId} = req.params; 
  const project = await Project.findById(projectId)
    .populate("members", "name email")
    .populate("owner", "name email");
  if (!project) {
    res.status(404);
    throw new Error("Project not found");
  }
  const allMembers = [
    project.owner,
    ...project.members,
  ];

  res.status(200).json({
    projectId: project._id,
    members: allMembers,
  });
});