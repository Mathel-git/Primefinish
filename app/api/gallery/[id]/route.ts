import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Gallery from "@/models/Gallery";

interface Params {
  params: Promise<{
    id: string;
  }>;
}

export async function PUT(
  req: NextRequest,
  { params }: Params
) {
  try {
    await connectDB();

    const { id } = await params;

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

    const gallery = await Gallery.findByIdAndUpdate(
      id,
      {
        title,
        category,
        image,
        featured: body.featured ?? false,
      },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!gallery) {
      return NextResponse.json(
        {
          success: false,
          error: "Gallery image not found.",
        },
        {
          status: 404,
        }
      );
    }

    return NextResponse.json({
      success: true,
      data: gallery,
    });
  } catch (error) {
    console.error("Gallery PUT Error:", error);

    return NextResponse.json(
      {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : "Unable to update gallery image.",
      },
      {
        status: 500,
      }
    );
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: Params
) {
  try {
    await connectDB();

    const { id } = await params;

    const gallery = await Gallery.findByIdAndDelete(id);

    if (!gallery) {
      return NextResponse.json(
        {
          success: false,
          error: "Gallery image not found.",
        },
        {
          status: 404,
        }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Gallery image deleted successfully.",
    });
  } catch (error) {
    console.error("Gallery DELETE Error:", error);

    return NextResponse.json(
      {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : "Unable to delete gallery image.",
      },
      {
        status: 500,
      }
    );
  }
}