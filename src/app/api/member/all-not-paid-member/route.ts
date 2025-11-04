import dbConnect from "@/database/DbConnect/db.config";
import memberModel from "@/database/models/Member";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
    try {
        await dbConnect();
        const members = await memberModel.find({ isPaid: false });
        return NextResponse.json(
            { success: true, message: "Not paid members fetched successfully", members },
            { status: 200 }
        );
    } catch (error) {
        console.error("Error fetching not paid members:", error);
        return NextResponse.json(
            { success: false, message: "Internal Server Error" },
            { status: 500 }
        );
    }
}
