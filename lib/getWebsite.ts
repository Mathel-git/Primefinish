import { connectDB } from "@/lib/mongodb";
import Website from "@/models/Website";

export async function getWebsite() {
  try {
    await connectDB();

    const website = await Website.findOne().lean();

    if (!website) {
      return null;
    }

    return website;
  } catch (error) {
    console.error("Website settings could not be loaded:", error);

    return null;
  }
}