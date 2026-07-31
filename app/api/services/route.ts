import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Service from "@/models/Service";

export async function GET() {
  try {
    await connectDB();

    const services = await Service.find()
      .sort({ createdAt: -1 })
      .lean();

    console.log("========== FIRST SERVICE ==========");
    console.log(JSON.stringify(services[0], null, 2));
    console.log("===================================");

    return NextResponse.json({
      success: true,
      count: services.length,
      data: services,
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

    const service = await Service.create({
      title: body.title,
      slug: body.slug,
      shortDescription: body.shortDescription,
      description: body.description,
      image: body.image,
      featured: body.featured ?? false,

      benefits: body.benefits ?? [],

      includes: body.includes ?? [],

      process:
        body.process ?? [
          "Book Service",
          "Schedule Appointment",
          "Professional Cleaning",
          "Quality Inspection",
          "Enjoy Your Space",
        ],

      faqs: body.faqs ?? [],
    });

    return NextResponse.json(
      {
        success: true,
        data: service,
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