import { NextResponse } from "next/server";

import { connectDB } from "@/lib/mongodb";

import Contact from "@/models/Contact";
import Booking from "@/models/Booking";
import Project from "@/models/Project";
import Service from "@/models/Service";

export async function GET() {
  try {
    await connectDB();

    const [
      contacts,
      bookings,
      services,
      projects,
    ] = await Promise.all([
      Contact.find().sort({
        createdAt: -1,
      }),

      Booking.find().sort({
        createdAt: -1,
      }),

      Service.find(),

      Project.find(),
    ]);

    const pending = bookings.filter(
      (b) => b.status === "Pending"
    ).length;

    const confirmed = bookings.filter(
      (b) => b.status === "Confirmed"
    ).length;

    const progress = bookings.filter(
      (b) => b.status === "In Progress"
    ).length;

    const completed = bookings.filter(
      (b) => b.status === "Completed"
    ).length;

    const cancelled = bookings.filter(
      (b) => b.status === "Cancelled"
    ).length;

    return NextResponse.json({
      success: true,

      stats: {
        totalContacts: contacts.length,
        totalBookings: bookings.length,
        totalServices: services.length,
        totalProjects: projects.length,

        pending,
        confirmed,
        progress,
        completed,
        cancelled,
      },

      recentContacts: contacts.slice(0, 5),

      recentBookings: bookings.slice(0, 5),
    });

  } catch (error) {

    console.error(error);

    return NextResponse.json(
      {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : String(error),
      },
      {
        status: 500,
      }
    );
  }
}