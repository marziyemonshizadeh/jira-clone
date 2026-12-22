import mongoose, { Schema, Model, Types } from "mongoose";
import {
  DEFAULT_CUSTOM_JOB_TITLES,
  WORKSPACE_PLAN,
  WORKSPACE_PLANS,
  type WorkspacePlan,
} from "../services/constants";

export type { WorkspacePlan };

export interface IWorkspace {
  _id: Types.ObjectId;
  name: string;
  slug: string;
  logoUrl?: string | null;
  plan: WorkspacePlan;
  ownerId: Types.ObjectId;
  customJobTitles: string[];
  createdAt: Date;
  updatedAt: Date;
}

const WorkspaceModelSchema = new Schema<IWorkspace>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    logoUrl: {
      type: String,
      default: null,
    },
    plan: {
      type: String,
      enum: [...WORKSPACE_PLANS],
      default: WORKSPACE_PLAN.FREE,
    },
    ownerId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    customJobTitles: {
      type: [String],
      default: () => [...DEFAULT_CUSTOM_JOB_TITLES],
    },
  },
  {
    timestamps: true,
  },
);

export const WorkspaceModel: Model<IWorkspace> =
  mongoose.models.Workspace ||
  mongoose.model<IWorkspace>("Workspace", WorkspaceModelSchema);
