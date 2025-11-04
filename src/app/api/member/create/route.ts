import dbConnect from "@/database/DbConnect/db.config";
import { NextResponse } from "next/server";
import imagekit from "@/lib/imagekit";
import memberModel from "@/database/models/Member";

export async function POST(request: Request) {
  try {
    await dbConnect();

    const { name, email, phone, image, membershipId, membershipAmount } =
      await request.json();

    const gymId = request.headers.get("x-gym-id");
    // console.log(gymId);
    // console.log(name, email, phone, address, image, membershipId, membershipAmount);

    if (
      !name ||
      !email ||
      !phone ||
      !membershipId ||
      !membershipAmount ||
      !image
    ) {
      return NextResponse.json(
        { success: false, message: "All required fields must be provided" },
        { status: 400 }
      );
    }

    // ✅ Upload image to ImageKit
    const uploadedImage = await imagekit.upload({
      file: image, // Base64 encoded image or file URL
      fileName: `${name}_profile_${Date.now()}.jpg`,
      folder: "/members", // Optional folder inside ImageKit
    });

    // ✅ Store member in DB with image URL
    const newMember = await memberModel.create({
      name,
      email,
      phone,
      gymId, // Using a default gym ID for testing
      membershipId,
      membershipAmount,
      image: uploadedImage.url, // store the URL
    });

    return NextResponse.json(
      {
        success: true,
        message: "Member created successfully",
        data: newMember,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error creating member:", error);
    return NextResponse.json(
      { success: false, message: "Internal Server Error" },
      { status: 500 }
    );
  }
}
