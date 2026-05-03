import Project from "../models/Project.js";
import Task from "../models/Task.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const createTask = asyncHandler(async (req, res) => {
  const { title, description, priority, projectId, assignedTo, dueDate } = req.body;
  if (!title || !projectId) {
    res.status(400);
    throw new Error("Title and project are required");
  }
  const existingProject = await Project.findById(projectId);
  if (!existingProject) {
    res.status(404);
    throw new Error("Project not found");
  }
  if (assignedTo) {
    const isMember =
      existingProject.owner.toString() === assignedTo ||
      existingProject.members.includes(assignedTo);

    if (!isMember) {
      res.status(400);
      throw new Error("Assigned user is not part of this project");
    }
  }
  const task = await Task.create({
    title,
    description,
    project:projectId,
    priority,
    assignedTo,
    dueDate,
  });

  res.status(201).json(task);
});


export const addCommit = asyncHandler(async (req, res) => {
  const { taskId } = req.params;
  const { message ,status} = req.body;

  if (!message) {
    res.status(400);
    throw new Error("Commit message is required");
  }

  const task = await Task.findById(taskId);
  if (!task) {
    res.status(404);
    throw new Error("Task not found");
  }

  if (
    req.user.role !== "admin" &&
    task.assignedTo?.toString() !== req.user._id.toString()
  ) {
    res.status(403);
    throw new Error("Not authorized to add commit");
  }
  task.commits.push({
    message,
    committedBy: req.user._id,
  });
  if (status) {
  task.status = status; 
}

  await task.save();

  res.status(200).json({
    message: "Commit added successfully",
    commits: task.commits,
  });
});



export const getTasksByProject = asyncHandler(async (req, res) => {
  const { projectId } = req.params;
  const project = await Project.findById(projectId);
  if (!project) {
    res.status(404);
    throw new Error("Project not found");
  }
  const isMember =
    project.owner.toString() === req.user._id.toString() ||
    project.members.includes(req.user._id);

  if (!isMember && req.user.role !== "admin") {
    res.status(403);
    throw new Error("Not authorized to view this project's tasks");
  }

  const tasks = await Task.find({ project: projectId })
    .populate("assignedTo", "name email")
    .populate("project", "name");

  res.status(200).json(tasks);
});




export const getTasksByUser = asyncHandler(async (req, res) => {
  const userId = req.user._id
  const tasks = await Task.find({ assignedTo: userId })
    .populate("assignedTo", "name email")
    .populate("project", "name");

  res.status(200).json(tasks);
});