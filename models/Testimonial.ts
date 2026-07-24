import mongoose, {
  Schema,
 Document,
  models,
  model,
} from "mongoose";

export interface ITestimonial
  extends Document {
  name: string;
  role: string;
  review: string;
  image: string;
  rating: number;
  featured: boolean;
}

const TestimonialSchema =
  new Schema(
    {
      name: {
        type: String,
        required: true,
      },

      role: {
        type: String,
        required: true,
      },

      review: {
        type: String,
        required: true,
      },

      image: {
        type: String,
        required: true,
      },

      rating: {
        type: Number,
        default: 5,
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

export default
  models.Testimonial ||
  model(
    "Testimonial",
    TestimonialSchema
  );