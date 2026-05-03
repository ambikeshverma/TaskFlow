import mongoose from "mongoose";

const commitSchema = new mongoose.Schema(
  {
    message: {
      type: String,
      required: true,
    },
    committedAt: {
      type: Date,
      default: Date.now,
    },
    committedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },
  { _id: false }
);

const taskSchema = new mongoose.Schema(
  {
    title: String,
    description: String,

    project: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Project",
    },

    assignedTo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    status: {
      type: String,
      enum: ["todo", "in-progress", "done"],
      default: "todo",
    },
    priority: {
      type: String,
      enum: ["high", "medium", "normal"],
      default: "normal",
    },

    dueDate: Date,

   
    commits: [commitSchema], 
  },
  { timestamps: true }
);

export default mongoose.model("Task", taskSchema);