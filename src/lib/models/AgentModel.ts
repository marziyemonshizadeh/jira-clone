import mongoose, { Schema, Model, Types } from "mongoose";

export type AgentStatus = "IDLE" | "RUNNING" | "DISABLED";

export interface IAgent {
  _id: Types.ObjectId;
  workspaceId: Types.ObjectId;
  name: string;
  description?: string | null;
  avatar?: string | null;
  provider: string; // مثلاً "google", "anthropic", "openai"
  model: string; // مثلاً "gemini-2.5-flash", "claude-sonnet-4-5"
  systemPrompt: string;
  tools: string[];
  status: AgentStatus;
  createdById: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const AgentSchema = new Schema<IAgent>(
  {
    workspaceId: {
      type: Schema.Types.ObjectId,
      ref: "Workspace",
      required: true,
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
    avatar: {
      type: String,
      default: null,
    },
    provider: {
      type: String,
      required: true,
      trim: true,
    },
    model: {
      type: String,
      required: true,
      trim: true,
    },
    systemPrompt: {
      type: String,
      required: true,
    },
    tools: {
      type: [String],
      default: ["add_comment", "create_subtask", "move_to_column"],
    },
    status: {
      type: String,
      enum: ["IDLE", "RUNNING", "DISABLED"],
      default: "IDLE",
    },
    createdById: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

AgentSchema.index({ workspaceId: 1, status: 1 });

export const Agent: Model<IAgent> =
  mongoose.models.Agent || mongoose.model<IAgent>("Agent", AgentSchema);