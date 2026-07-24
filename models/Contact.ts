import mongoose, {
  Schema,
  Document,
  models,
  model,
} from "mongoose";

export interface IContact extends Document {
  name: string;
  email: string;
  phone?: string;
  service?: string;
  message: string;
  createdAt: Date;
  updatedAt: Date;
}

const ContactSchema = new Schema<IContact>(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },

    email: {
      type: String,
      required: [true, "Email is required"],
      trim: true,
      lowercase: true,
    },

    phone: {
      type: String,
      trim: true,
    },

    service: {
      type: String,
      trim: true,
    },

    message: {
      type: String,
      required: [true, "Message is required"],
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

const Contact =
  models.Contact ||
  model<IContact>("Contact", ContactSchema);

export default Contact;