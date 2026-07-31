import {
  Schema,
  model,
  models,
  Document,
} from "mongoose";

interface IFaq {
  question: string;
  answer: string;
}

export interface IService extends Document {
  title: string;
  slug: string;
  shortDescription: string;
  description?: string;
  image?: string;
  featured: boolean;

  benefits: string[];
  includes: string[];
  process: string[];
  faqs: IFaq[];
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

    // NEW FIELDS

    benefits: {
      type: [String],
      default: [],
    },

    includes: {
      type: [String],
      default: [],
    },

    process: {
      type: [String],
      default: [
        "Book Service",
        "Schedule Appointment",
        "Professional Cleaning",
        "Quality Inspection",
        "Enjoy Your Space",
      ],
    },

    faqs: [
      {
        question: {
          type: String,
          default: "",
        },

        answer: {
          type: String,
          default: "",
        },
      },
    ],
  },
  {
    timestamps: true,
  }
);

const Service =
  models.Service ||
  model<IService>("Service", ServiceSchema);

export default Service;