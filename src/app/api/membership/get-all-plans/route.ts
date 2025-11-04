import dbConnect from "@/database/DbConnect/db.config";
import memberShipModel from "@/database/models/MemberShip";
import { NextResponse } from "next/server";
export async function GET(request: Request) {
    try {
        await dbConnect();
        const plans = await memberShipModel.find();
        return NextResponse.json(
            { success: true, message: "Plans fetched successfully", plans },
            { status: 200 }
        );
    } catch (error) {
        console.error("Error getting all plans:", error);
        return NextResponse.json(
            { success: false, message: "Internal Server Error" },
            { status: 500 }
        );
    }
}