import dbConnect from "@/database/DbConnect/db.config";
import memberModel from "@/database/models/Member";
import { NextResponse } from "next/server";

export async function GET(request:Request) {
  try {
    await dbConnect();

    const now = new Date();
    const gymId = request.headers.get("x-gym-id"); 
    // Update all members whose due date is passed and are still marked paid
    const result = await memberModel.updateMany(
      {
        nextPaymentDue: { $lt: now },
        isPaid: true,
      },
      {
        $set: { isPaid: false, paymentStatus: "Pending" },
      }
    );

    const members = await memberModel.find({gymId:gymId});

    return NextResponse.json(
      {
        success: true,
        message: `Members fetched successfully. ${result.modifiedCount} members marked pending.`,
        members,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error getting all members:", error);
    return NextResponse.json(
      { success: false, message: "Internal Server Error" },
      { status: 500 }
    );
  }
}
