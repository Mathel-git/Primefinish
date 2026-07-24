import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

import Service from "../models/Service";

const services = [
  {
    title: "Residential Cleaning",
    slug: "residential-cleaning",
    shortDescription:
      "Professional cleaning services for apartments, homes and residential properties.",
    featured: true,
  },
  {
    title: "Commercial Cleaning",
    slug: "commercial-cleaning",
    shortDescription:
      "Reliable cleaning solutions for commercial buildings and business premises.",
    featured: true,
  },
  {
    title: "Office Cleaning",
    slug: "office-cleaning",
    shortDescription:
      "Daily and scheduled office cleaning that creates a productive workplace.",
    featured: true,
  },
  {
    title: "Post-Construction Cleaning",
    slug: "post-construction-cleaning",
    shortDescription:
      "Complete removal of dust and construction debris after building projects.",
    featured: true,
  },
  {
    title: "Move-In Cleaning",
    slug: "move-in-cleaning",
    shortDescription:
      "Deep cleaning before moving into a new home or apartment.",
    featured: false,
  },
  {
    title: "Move-Out Cleaning",
    slug: "move-out-cleaning",
    shortDescription:
      "Leave your previous property spotless before handing it over.",
    featured: false,
  },
  {
    title: "Deep Cleaning",
    slug: "deep-cleaning",
    shortDescription:
      "Intensive cleaning for kitchens, bathrooms and every hidden corner.",
    featured: false,
  },
  {
    title: "Upholstery Cleaning",
    slug: "upholstery-cleaning",
    shortDescription:
      "Professional cleaning for sofas, chairs, mattresses and fabric furniture.",
    featured: false,
  },
  {
    title: "Janitorial Services",
    slug: "janitorial-services",
    shortDescription:
      "Routine janitorial solutions for offices, schools and institutions.",
    featured: false,
  },
  {
    title: "Fumigation",
    slug: "fumigation",
    shortDescription:
      "Safe pest control and fumigation services for homes and businesses.",
    featured: false,
  },
  {
    title: "Laundry Services",
    slug: "laundry-services",
    shortDescription:
      "Professional washing, ironing and garment care services.",
    featured: false,
  },
  {
    title: "Industrial Cleaning",
    slug: "industrial-cleaning",
    shortDescription:
      "Heavy-duty cleaning services for factories, warehouses and industrial facilities.",
    featured: false,
  },
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGODB_URI!);

    console.log("✅ Connected to MongoDB");

    await Service.deleteMany({});

    console.log("🗑 Existing services removed");

    await Service.insertMany(services);

    console.log(`✅ ${services.length} services inserted`);

    process.exit(0);
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
}

seed();