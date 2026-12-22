import mongoose, { Schema, Model, Types } from "mongoose";

export type IssueType = "TASK" | "BUG" | "STORY" | "EPIC";
export type IssuePriority = "LOWEST" | "LOW" | "MEDIUM" | "HIGH" | "HIGHEST";
export type AssigneeType = "USER" | "AGENT" | null;

export interface IIssue {
  _id: Types.ObjectId;
  workspaceId: Types.ObjectId;
  projectId: Types.ObjectId;
  boardId: Types.ObjectId;
  columnId: Types.ObjectId;
  issueNumber: number;
  title: string;
  description?: string | null;
  type: IssueType;
  priority: IssuePriority;
  position: number;
  storyPoints?: number | null;
  dueDate?: Date | null;
  completedAt?: Date | null;
  reporterId: Types.ObjectId;
  assigneeType: AssigneeType;
  assigneeId?: Types.ObjectId | null;
  assigneeAgentId?: Types.ObjectId | null;
  parentId?: Types.ObjectId | null;
  labels: string[];
  createdAt: Date;
  updatedAt: Date;
}

const IssueSchema = new Schema<IIssue>(
  {
    workspaceId: {
      type: Schema.Types.ObjectId,
      ref: "Workspace",
      required: true,
    },
    projectId: {
      type: Schema.Types.ObjectId,
      ref: "Project",
      required: true,
    },
    boardId: {
      type: Schema.Types.ObjectId,
      ref: "Board",
      required: true,
    },
    columnId: {
      type: Schema.Types.ObjectId,
      ref: "Column",
      required: true,
    },
    issueNumber: {
      type: Number,
      required: true,
      min: 1,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      default: null,
    },
    type: {
      type: String,
      enum: ["TASK", "BUG", "STORY", "EPIC"],
      default: "TASK",
    },
    priority: {
      type: String,
      enum: ["LOWEST", "LOW", "MEDIUM", "HIGH", "HIGHEST"],
      default: "MEDIUM",
    },
    position: {
      type: Number,
      required: true,
      default: 1000,
    },
    storyPoints: {
      type: Number,
      default: null,
      min: 0,
    },
    dueDate: {
      type: Date,
      default: null,
    },
    completedAt: {
      type: Date,
      default: null,
    },
    reporterId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    assigneeType: {
      type: String,
      enum: ["USER", "AGENT", null],
      default: null,
    },
    assigneeId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
    assigneeAgentId: {
      type: Schema.Types.ObjectId,
      ref: "Agent",
      default: null,
    },
    parentId: {
      type: Schema.Types.ObjectId,
      ref: "Issue",
      default: null,
    },
    labels: {
      type: [String],
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

IssueSchema.index({ columnId: 1, position: 1 });
IssueSchema.index({ projectId: 1, issueNumber: 1 }, { unique: true });
IssueSchema.index({ boardId: 1, assigneeId: 1 });
IssueSchema.index({ boardId: 1, assigneeAgentId: 1 });
IssueSchema.index({ workspaceId: 1, assigneeId: 1, columnId: 1 });
IssueSchema.index({ workspaceId: 1, completedAt: -1 });
IssueSchema.index({ assigneeId: 1, completedAt: -1 });
IssueSchema.index({ parentId: 1 });

export const Issue: Model<IIssue> =
  mongoose.models.Issue || mongoose.model<IIssue>("Issue", IssueSchema);