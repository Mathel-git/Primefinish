import mongoose, {
  Schema,
  Document,
  models,
  model,
} from "mongoose";

export interface IBooking extends Document {
  name: string;
  email: string;
  phone: string;

  service: string;

  address: string;

  preferredDate: string;
  preferredTime?: string;

  propertyType?: string;

  bedrooms?: number;
  bathrooms?: number;
  squareMeters?: number;

  notes?: string;

  estimatedPrice?: number;
  finalPrice?: number;

  paymentStatus: string;

  assignedTo?: string;

  status: string;

  createdAt: Date;
  updatedAt: Date;
}

const BookingSchema = new Schema<IBooking>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },

    phone: {
      type: String,
      required: true,
      trim: true,
    },

    service: {
      type: String,
      required: true,
      trim: true,
    },

    address: {
      type: String,
      required: true,
      trim: true,
    },

    preferredDate: {
      type: String,
      required: true,
    },

    preferredTime: {
      type: String,
      default: "",
    },

    propertyType: {
      type: String,
      default: "",
    },

    bedrooms: {
      type: Number,
      default: 0,
    },

    bathrooms: {
      type: Number,
      default: 0,
    },

    squareMeters: {
      type: Number,
      default: 0,
    },

    notes: {
      type: String,
      default: "",
    },

    estimatedPrice: {
      type: Number,
      default: 0,
    },

    finalPrice: {
      type: Number,
      default: 0,
    },

    paymentStatus: {
      type: String,
      enum: [
        "Pending",
        "Paid",
        "Partially Paid",
        "Refunded",
      ],
      default: "Pending",
    },

    assignedTo: {
      type: String,
      default: "",
    },

    status: {
      type: String,
      enum: [
        "Pending",
        "Confirmed",
        "In Progress",
        "Completed",
        "Cancelled",
      ],
      default: "Pending",
    },
  },
  {
    timestamps: true,
  }
);

const Booking =
  models.Booking ||
  model<IBooking>("Booking", BookingSchema);

export default Booking;