import mongoose, { Schema, Model, Types } from "mongoose";

export interface IColumn {
  _id: Types.ObjectId;
  boardId: Types.ObjectId;
  name: string;
  position: number;
  wipLimit?: number | null;
  isDoneColumn: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const ColumnSchema = new Schema<IColumn>(
  {
    boardId: {
      type: Schema.Types.ObjectId,
      ref: "Board",
      required: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    position: {
      type: Number,
      required: true,
      default: 1000,
    },
    wipLimit: {
      type: Number,
      default: null,
      min: 1,
    },
    isDoneColumn: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

ColumnSchema.index({ boardId: 1, position: 1 });

export const Column: Model<IColumn> =
  mongoose.models.Column || mongoose.model<IColumn>("Column", ColumnSchema);