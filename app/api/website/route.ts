import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Website from "@/models/Website";

export async function GET() {
  try {
    await connectDB();

    let website = await Website.findOne();

    if (!website) {
      website = await Website.create({});
    }

    return NextResponse.json({
      success: true,
      data: website,
    });

  } catch (error) {
    console.error("Website GET Error:", error);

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

export async function POST(req: NextRequest) {
  try {
    await connectDB();

    const body = await req.json();

    let website = await Website.findOne();

    if (website) {
      website = await Website.findByIdAndUpdate(
        website._id,
        body,
        {
          new: true,
          runValidators: true,
        }
      );
    } else {
      website = await Website.create(body);
    }

    return NextResponse.json({
      success: true,
      data: website,
    });

  } catch (error) {
    console.error("Website POST Error:", error);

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

export async function PUT(req: NextRequest) {
  try {
    await connectDB();

    const body = await req.json();

    let website = await Website.findOne();

    if (website) {
      website = await Website.findByIdAndUpdate(
        website._id,
        body,
        {
          new: true,
          runValidators: true,
        }
      );
    } else {
      website = await Website.create(body);
    }

    return NextResponse.json({
      success: true,
      data: website,
    });

  } catch (error) {
    console.error("Website PUT Error:", error);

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