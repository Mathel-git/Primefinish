import { NextRequest, NextResponse } from "next/server";
import { render } from "@react-email/render";

import { connectDB } from "@/lib/mongodb";
import Contact from "@/models/Contact";

import { resend, FROM_EMAIL } from "@/lib/resend";

import ContactConfirmation from "@/emails/ContactConfirmation";
import AdminContactNotification from "@/emails/AdminContactNotification";

export async function GET() {
  try {
    await connectDB();

    const contacts = await Contact.find().sort({
      createdAt: -1,
    });

    return NextResponse.json({
      success: true,
      count: contacts.length,
      data: contacts,
    });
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

export async function POST(req: NextRequest) {
  try {
    await connectDB();

    const body = await req.json();

    const contact = await Contact.create({
      name: body.name,
      email: body.email,
      phone: body.phone,
      service: body.service,
      message: body.message,
    });

    // ==========================
    // Customer Email
    // ==========================

    try {
      const customerEmail = await render(
        ContactConfirmation({
          name: contact.name,
        })
      );

      await resend.emails.send({
        from: FROM_EMAIL,
        to: contact.email,
        subject: "Thank You for Contacting PrimeFinish Services",
        html: customerEmail,
      });

    } catch (err) {
      console.error("Customer email failed:", err);
    }

    // ==========================
    // Admin Email
    // ==========================

    try {
      const adminEmail = await render(
        AdminContactNotification({
          name: contact.name,
          email: contact.email,
          phone: contact.phone,
          service: contact.service,
          message: contact.message,
        })
      );

      await resend.emails.send({
        from: FROM_EMAIL,
        to: "primefinishservice@gmail.com",
        subject: `New Contact Request - ${contact.service}`,
        html: adminEmail,
      });

    } catch (err) {
      console.error("❌ Admin email failed:", err);
    }

    return NextResponse.json(
      {
        success: true,
        data: contact,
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
        error: error instanceof Error ? error.message : String(error),
      },
      {
        status: 500,
      }
    );
  }
}