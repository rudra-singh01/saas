import dbConnect from "@/database/DbConnect/db.config";
import memberModel from "@/database/models/Member";
import { NextResponse } from "next/server";

export async function DELETE(request: Request) {
  try {
    await dbConnect();

    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    const gymId = request.headers.get("x-gym-id");

    if (!id) {
      return NextResponse.json(
        { success: false, message: "Member ID is required" },
        { status: 400 }
      );
    }

    // Check if member exists
    const existingMember = await memberModel.findById(id);
    if (!existingMember) {
      return NextResponse.json(
        { success: false, message: "Member not found" },
        { status: 404 }
      );
    }

    await memberModel.findByIdAndDelete(id);

    return NextResponse.json(
      {
        success: true,
        message: "Member deleted successfully",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error deleting member:", error);
    return NextResponse.json(
      { success: false, message: "Internal Server Error" },
      { status: 500 }
    );
  }
}
