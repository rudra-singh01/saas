import memberShipModel from "@/database/models/MemberShip";
import { NextResponse } from "next/server";
import dbConnect from "@/database/DbConnect/db.config";

export async function PUT(request: Request) {
  try {
    await dbConnect();

    const { id, type, price, duration, description, benefits } = await request.json();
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

    const updatedPlan = await memberShipModel.findByIdAndUpdate(
      id,
      {
        type,
        price,
        duration,
        description,
        benefits,
      },
      { new: true }
    );

    return NextResponse.json(
      {
        success: true,
        message: "Plan updated successfully",
        data: updatedPlan,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error updating plan:", error);
    return NextResponse.json(
      { success: false, message: "Internal Server Error" },
      { status: 500 }
    );
  }
}
