import mongoose, { Schema, Model, Types } from "mongoose";

export type InvitableWorkspaceRole = "ADMIN" | "MEMBER" | "VIEWER";

export interface IInvitation {
  _id: Types.ObjectId;
  workspaceId: Types.ObjectId;
  email: string;
  role: InvitableWorkspaceRole;
  jobTitle?: string | null;
  teamIds: Types.ObjectId[];
  tokenHash: string;
  invitedById: Types.ObjectId;
  expiresAt: Date;
  acceptedAt?: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

const InvitationSchema = new Schema<IInvitation>(
  {
    workspaceId: {
      type: Schema.Types.ObjectId,
      ref: "Workspace",
      required: true,
    },
    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },
    role: {
      type: String,
      enum: ["ADMIN", "MEMBER", "VIEWER"],
      default: "MEMBER",
    },
    jobTitle: {
      type: String,
      trim: true,
      default: null,
    },
    teamIds: [
      {
        type: Schema.Types.ObjectId,
        ref: "Team",
      },
    ],
    tokenHash: {
      type: String,
      required: true,
      unique: true,
    },
    invitedById: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    expiresAt: {
      type: Date,
      required: true,
    },
    acceptedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

InvitationSchema.index({ workspaceId: 1, email: 1 });
InvitationSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

export const Invitation: Model<IInvitation> =
  mongoose.models.Invitation ||
  mongoose.model<IInvitation>("Invitation", InvitationSchema);