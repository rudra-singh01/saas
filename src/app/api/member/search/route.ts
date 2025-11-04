import dbConnect from "@/database/DbConnect/db.config";
import { NextResponse } from "next/server";
import memberModel from "@/database/models/Member";

export async function GET(request: Request) {
  try {
    await dbConnect();

    const url = new URL(request.url);
    const query = url.searchParams.get("query") || "";
    const gymId = request.headers.get("x-gym-id"); // 👈 identify which gym/user is making the request

    if (!gymId) {
      return NextResponse.json(
        { success: false, message: "Missing gym ID" },
        { status: 400 }
      );
    }

    let members;

    // ✅ if no query → fetch all members of that gym
    if (query.trim() === "") {
      members = await memberModel.find({ gymId }).limit(50);
    } else {
      // ✅ otherwise search by name/email/phone
      members = await memberModel
        .find({
          gymId, // filter by gymId too
          $or: [
            { name: { $regex: query, $options: "i" } },
            { email: { $regex: query, $options: "i" } },
            { phone: { $regex: query, $options: "i" } },
          ],
        })
        .limit(50);
    }

    return NextResponse.json({ success: true, members }, { status: 200 });
  } catch (error) {
    console.error("Error searching members:", error);
    return NextResponse.json(
      { success: false, message: "Internal Server Error" },
      { status: 500 }
    );
  }
}
