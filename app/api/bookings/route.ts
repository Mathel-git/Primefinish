import { NextRequest, NextResponse } from "next/server";
import { render } from "@react-email/render";

import { connectDB } from "@/lib/mongodb";
import Booking from "@/models/Booking";

import { resend, FROM_EMAIL } from "@/lib/resend";

import BookingConfirmation from "@/emails/BookingConfirmation";
import AdminBookingNotification from "@/emails/AdminBookingNotification";

export async function GET() {
  try {
    await connectDB();

    const bookings = await Booking.find().sort({
      createdAt: -1,
    });

    return NextResponse.json({
      success: true,
      count: bookings.length,
      data: bookings,
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: String(error),
      },
      {
        status: 500,
      }
    );
  }
}

export async function POST(
  req: NextRequest
) {
  try {
    await connectDB();

    const body = await req.json();

    const {
      name,
      email,
      phone,
      service,
      address,
      preferredDate,
      preferredTime,
      propertyType,
      bedrooms,
      bathrooms,
      squareMeters,
      message,
    } = body;

    if (
      !name ||
      !email ||
      !phone ||
      !service ||
      !address ||
      !preferredDate
    ) {
      return NextResponse.json(
        {
          success: false,
          error: "Please complete all required fields.",
        },
        {
          status: 400,
        }
      );
    }

    const booking = await Booking.create({
      name,
      email,
      phone,
      service,
      address,

      preferredDate,
      preferredTime,

      propertyType,

      bedrooms,
      bathrooms,
      squareMeters,

      notes: message,

      estimatedPrice: 0,
      finalPrice: 0,

      paymentStatus: "Pending",

      assignedTo: "",

      status: "Pending",
    });

    // ============================================
    // Customer Email
    // ============================================

    try {
      const customerEmail = await render(
        BookingConfirmation({
          name: booking.name,
          service: booking.service,
          preferredDate: booking.preferredDate,
        })
      );

      await resend.emails.send({
        from: FROM_EMAIL,
        to: booking.email,
        subject: "Your Booking Has Been Received",
        html: customerEmail,
      });

    } catch (err) {
      console.error(
        "Customer email failed:",
        err
      );
    }

    // ============================================
    // Admin Email
    // ============================================

    try {
      const adminEmail = await render(
        AdminBookingNotification({
          name: booking.name,
          email: booking.email,
          phone: booking.phone,
          service: booking.service,
          address: booking.address,
          preferredDate: booking.preferredDate,
          notes: booking.notes,
        })
      );

      await resend.emails.send({
        from: FROM_EMAIL,
        to: "primefinishservice@gmail.com",
        subject: "New Booking Received",
        html: adminEmail,
      });

    } catch (err) {
      console.error(
        "Admin email failed:",
        err
      );
    }

    return NextResponse.json(
      {
        success: true,
        data: booking,
      },
      {
        status: 201,
      }
    );
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        error: String(error),
      },
      {
        status: 500,
      }
    );
  }
}