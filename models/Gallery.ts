import mongoose, {
  Schema,
  model,
  models,
  Document,
} from "mongoose";

export interface IGallery extends Document {
  title: string;
  category: string;
  image: string;
  featured: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const GallerySchema = new Schema<IGallery>(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    category: {
      type: String,
      required: true,
      trim: true,
    },

    image: {
      type: String,
      required: true,
      trim: true,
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

const Gallery =
  models.Gallery ||
  model<IGallery>("Gallery", GallerySchema);

export default Gallery;