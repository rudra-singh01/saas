import memberShipModel from "@/database/models/MemberShip";
import { NextResponse } from "next/server";
import dbConnect from "@/database/DbConnect/db.config";

export async function POST(request: Request) {
  try {
    await dbConnect();

    const { type, price, duration, description, benefits } = await request.json();
    const gymId = request.headers.get("x-gym-id");
    if (!gymId) {
      return NextResponse.json(
        { success: false, message: "Gym ID missing" },
        { status: 400 }
      );
    }
    const membership = await memberShipModel.create({
      type,
      price,
      duration,
      description,
      benefits,
      gymId,
    });

    return NextResponse.json(
      {
        success: true,
        message: "Membership created successfully",
        data: membership,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error creating membership:", error);
    return NextResponse.json(
      { success: false, message: "Internal Server Error" },
      { status: 500 }
    );
  }
}
