import mongoose, {
  Schema,
  Document,
  models,
  model,
} from "mongoose";

export interface IProject extends Document {
  title: string;
  location: string;
  category: string;
  description: string;
  image: string;
  featured: boolean;
  completedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const ProjectSchema = new Schema<IProject>(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    location: {
      type: String,
      required: true,
      trim: true,
    },

    category: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
    },

    image: {
      type: String,
      required: true,
    },

    featured: {
      type: Boolean,
      default: false,
    },

    completedAt: {
      type: Date,
    },
  },
  {
    timestamps: true,
  }
);

export default
  models.Project ||
  model<IProject>(
    "Project",
    ProjectSchema
  );