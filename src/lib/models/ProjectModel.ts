import mongoose, { Schema, Model, Types } from "mongoose";

export type ProjectType = "KANBAN" | "SCRUM";

export interface IProject {
  _id: Types.ObjectId;
  workspaceId: Types.ObjectId;
  key: string;
  name: string;
  description?: string | null;
  category: string;
  type: ProjectType;
  leadId?: Types.ObjectId | null;
  assignedTeamIds: Types.ObjectId[];
  issueCounter: number;
  createdAt: Date;
  updatedAt: Date;
}

const ProjectSchema = new Schema<IProject>(
  {
    workspaceId: {
      type: Schema.Types.ObjectId,
      ref: "Workspace",
      required: true,
    },
    key: {
      type: String,
      required: true,
      uppercase: true,
      trim: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      default: null,
    },
    category: {
      type: String,
      default: "GENERAL",
      trim: true,
    },
    type: {
      type: String,
      enum: ["KANBAN", "SCRUM"],
      default: "KANBAN",
    },
    leadId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
    assignedTeamIds: [
      {
        type: Schema.Types.ObjectId,
        ref: "Team",
      },
    ],
    issueCounter: {
      type: Number,
      default: 0,
      min: 0,
    },
  },
  {
    timestamps: true,
  }
);

ProjectSchema.index({ workspaceId: 1, key: 1 }, { unique: true });
ProjectSchema.index({ workspaceId: 1, assignedTeamIds: 1 });
ProjectSchema.index({ workspaceId: 1, category: 1 });
ProjectSchema.index({ workspaceId: 1, createdAt: -1 });

export const Project: Model<IProject> =
  mongoose.models.Project || mongoose.model<IProject>("Project", ProjectSchema);