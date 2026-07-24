import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";

import Contact from "@/models/Contact";
import Booking from "@/models/Booking";
import Service from "@/models/Service";
import Project from "@/models/Project";
import Testimonial from "@/models/Testimonial";
import Gallery from "@/models/Gallery";

export async function GET() {
  try {
    await connectDB();

    const [
      recentContacts,
      recentBookings,

      totalContacts,
      totalBookings,
      totalServices,
      totalProjects,
      totalTestimonials,
      totalGallery,

      pending,
      confirmed,
      progress,
      completed,
      cancelled,
    ] = await Promise.all([
      Contact.find()
        .sort({ createdAt: -1 })
        .limit(5),

      Booking.find()
        .sort({ createdAt: -1 })
        .limit(5),

      Contact.countDocuments(),

      Booking.countDocuments(),

      Service.countDocuments(),

      Project.countDocuments(),

      Testimonial.countDocuments(),

      Gallery.countDocuments(),

      Booking.countDocuments({
        status: "Pending",
      }),

      Booking.countDocuments({
        status: "Confirmed",
      }),

      Booking.countDocuments({
        status: "In Progress",
      }),

      Booking.countDocuments({
        status: "Completed",
      }),

      Booking.countDocuments({
        status: "Cancelled",
      }),
    ]);

    return NextResponse.json({
      success: true,

      stats: {
        totalContacts,
        totalBookings,
        totalServices,
        totalProjects,
        totalTestimonials,
        totalGallery,

        pending,
        confirmed,
        progress,
        completed,
        cancelled,
      },

      recentContacts: recentContacts ?? [],

      recentBookings: recentBookings ?? [],
    });
  } catch (error) {
    console.error("Dashboard Stats Error:", error);

    return NextResponse.json(
      {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : "Something went wrong",
      },
      {
        status: 500,
      }
    );
  }
}