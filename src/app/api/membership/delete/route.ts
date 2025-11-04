import memberShipModel from "@/database/models/MemberShip";
import { NextResponse } from "next/server";
import dbConnect from "@/database/DbConnect/db.config";

export async function DELETE(request: Request) {
  try {
    await dbConnect();

    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    const gymId = request.headers.get("x-gym-id");

    if (!id) {
      return NextResponse.json(
        { success: false, message: "Plan ID is required" },
        { status: 400 }
      );
    }

    // Check if plan exists
    const existingPlan = await memberShipModel.findById(id);
    if (!existingPlan) {
      return NextResponse.json(
        { success: false, message: "Plan not found" },
        { status: 404 }
      );
    }

    await memberShipModel.findByIdAndDelete(id);

    return NextResponse.json(
      {
        success: true,
        message: "Plan deleted successfully",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error deleting plan:", error);
    return NextResponse.json(
      { success: false, message: "Internal Server Error" },
      { status: 500 }
    );
  }
}
