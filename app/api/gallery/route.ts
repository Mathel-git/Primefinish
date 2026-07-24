import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Gallery from "@/models/Gallery";

export async function GET() {
  try {
    await connectDB();

    const gallery = await Gallery.find().sort({
      createdAt: -1,
    });

    return NextResponse.json({
      success: true,
      data: gallery,
    });
  } catch (error) {
    console.error("Gallery GET Error:", error);

    return NextResponse.json(
      {
        success: false,
        error: "Unable to fetch gallery images.",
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

    const title = body.title?.trim();
    const category = body.category?.trim();
    const image = body.image?.trim();

    if (!title || !category || !image) {
      return NextResponse.json(
        {
          success: false,
          error: "Title, category and image are required.",
        },
        {
          status: 400,
        }
      );
    }

    const gallery = await Gallery.create({
      title,
      category,
      image,
      featured: body.featured ?? false,
    });

    return NextResponse.json(
      {
        success: true,
        data: gallery,
      },
      {
        status: 201,
      }
    );
  } catch (error) {
    console.error("Gallery POST Error:", error);

    return NextResponse.json(
      {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : "Unable to save gallery image.",
      },
      {
        status: 500,
      }
    );
  }
}