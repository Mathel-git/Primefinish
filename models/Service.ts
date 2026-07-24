import {
  Schema,
  model,
  models,
  Document,
} from "mongoose";

export interface IService extends Document {
  title: string;
  slug: string;
  shortDescription: string;
  description?: string;
  image?: string;
  featured: boolean;
}

const ServiceSchema = new Schema<IService>(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    slug: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },

    shortDescription: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      default: "",
      trim: true,
    },

    image: {
      type: String,
      default: "",
    },

    featured: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

const Service =
  models.Service ||
  model<IService>("Service", ServiceSchema);

export default Service;