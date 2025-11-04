import dbConnect from "@/database/DbConnect/db.config";
import memberModel from "@/database/models/Member";
import { NextResponse } from "next/server";

export async function PUT(request: Request) {
  try {
    await dbConnect();
    const {
      id,
      name,
      email,
      phone,
      image,
      membershipId,
      membershipAmount,
    } = await request.json();
    const gymId = request.headers.get("x-gym-id");
    if (
      !id ||
      !name ||
      !email ||
      !phone ||
      !membershipId ||
      !membershipAmount
    ) {
      return NextResponse.json(
        { success: false, message: "All required fields must be provided" },
        { status: 400 }
      );
    }
    const member = await memberModel.findByIdAndUpdate(
      id,
      { name, email, phone, image, membershipId, membershipAmount },
      { new: true }
    );
    return NextResponse.json(
      { success: true, message: "Member updated successfully", member },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error updating member:", error);
    return NextResponse.json(
      { success: false, message: "Internal Server Error" },
      { status: 500 }
    );
  }
}
